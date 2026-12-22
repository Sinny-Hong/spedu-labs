(function () {
  const JUNE_SUBJECTS = ['國文', '英文', '數學', '生活', '社交'];
  const BOOL_FIELDS = ['國文', '英文', '數學', '生活', '社交', '巡迴', '訓練', '交通費', '教助員', '不入班'];
  const SUPPORT_FIELDS = ['交通費', '教助員', '不入班'];

  let currentTab = 'board';
  let viewMode = 'teacher';
  let poolOpen = window.innerWidth >= 640;
  let students = [];
  let groups = [];
  let teacherRoomMap = {};
  let selected = null;
  let isDirty = false;
  let undoStack = [];
  let previewRows = [];
  let toastTimer = null;

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function pushUndo() { undoStack.push(clone(groups)); if (undoStack.length > 15) undoStack.shift(); }

  function guessSubject(name) {
    if (!name) return '其他';
    if (name.includes('國')) return '國文';
    if (name.includes('英')) return '英文';
    if (name.includes('數')) return '數學';
    if (name.includes('生活')) return '生活';
    if (name.includes('社交')) return '社交';
    if (name.includes('巡迴')) return '巡迴';
    if (name.includes('訓練')) return '訓練';
    return '其他';
  }

  function getStudentCat(label) {
    const s = students.find(x => x.label === label);
    return (s && s.cat) ? s.cat.substring(0, 1) : '';
  }

  function isKnownStudent(label) {
    return students.some(s => s.label === label);
  }

  function setStatus(text, type) {
    const el = document.getElementById('statusBadge');
    if (!el) return;
    el.textContent = text;
    el.className = 'text-xs font-semibold px-2 py-0.5 rounded border shrink-0 ' +
      (type === 'dirty' ? 'bg-rose-50 text-rose-700 border-rose-200' :
       type === 'loading' ? 'bg-amber-50 text-amber-700 border-amber-200' :
       'bg-emerald-50 text-emerald-700 border-emerald-200');
  }

  function markDirty() { isDirty = true; setStatus('有未儲存變更', 'dirty'); }

  function showToast(type, title, msg) {
    const toast = document.getElementById('toast');
    document.getElementById('toastTitle').textContent = title;
    document.getElementById('toastMsg').textContent = msg;
    document.getElementById('toastBox').className = 'rounded-xl shadow-lg border px-4 py-3 text-sm flex items-start gap-2.5 ' +
      (type === 'danger' ? 'bg-rose-50 border-rose-300 text-rose-900' :
       type === 'info' ? 'bg-amber-50 border-amber-300 text-amber-900' :
       'bg-emerald-50 border-emerald-200 text-emerald-900');
    document.getElementById('toastIcon').textContent = type === 'danger' ? '🚨' : (type === 'info' ? 'ℹ️' : '✅');
    toast.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), type === 'danger' ? 5000 : 2500);
  }

  window.App = {
    hideToast() { document.getElementById('toast').classList.add('hidden'); },

    undoLast() {
      if (undoStack.length === 0) return showToast('info', '沒有可復原的動作', '');
      groups = undoStack.pop();
      markDirty();
      this.renderAll();
      showToast('info', '已復原上一步', '');
    },

    loadData(askConfirm) {
      if (askConfirm && isDirty && !confirm('尚有未儲存的變更，確定要重新讀取並覆蓋嗎？')) return;
      setStatus('讀取試算表中...', 'loading');
      google.script.run
        .withSuccessHandler(data => {
          students = (data.students || []).map(s => ({ ...s, flags: s.flags || {} }));
          groups = data.groups || [];
          teacherRoomMap = data.teacherRoomMap || {};
          selected = null;
          isDirty = false;
          undoStack = [];
          setStatus('已同步', 'ok');
          this.renderAll();
          showToast('success', '讀取完成', '共 ' + students.length + ' 位學生、' + groups.length + ' 個組別。');
        })
        .withFailureHandler(err => {
          setStatus('讀取失敗', 'dirty');
          showToast('danger', '讀取失敗', err.message || String(err));
        })
        .getInitialData();
    },

    saveCurrentTab() {
      const btn = document.getElementById('btnSave');
      btn.disabled = true; btn.textContent = '儲存中...';
      setStatus('寫入中...', 'loading');

      if (currentTab === 'needs') {
        google.script.run
          .withSuccessHandler(() => {
            btn.disabled = false; btn.textContent = '💾 儲存';
            isDirty = false; setStatus('A2 已儲存', 'ok');
            showToast('success', 'A2 需求已儲存', '僅更新勾選格與專團欄。');
          })
          .withFailureHandler(err => {
            btn.disabled = false; btn.textContent = '💾 儲存';
            setStatus('儲存失敗', 'dirty');
            showToast('danger', '儲存失敗', err.message || String(err));
          })
          .saveNeedsToA2(students);
      } else {
        const note = prompt('請輸入這次儲存的版本備註：', '分組調整');
        if (note === null) { btn.disabled = false; btn.textContent = '💾 儲存'; setStatus(isDirty ? '有未儲存變更' : '已同步', isDirty ? 'dirty' : 'ok'); return; }
        google.script.run
          .withSuccessHandler(res => {
            btn.disabled = false; btn.textContent = '💾 儲存';
            isDirty = false; setStatus('A3 已儲存', 'ok');
            showToast('success', '儲存成功', '已備份並更新 A3授課 ' + res.count + ' 列' + (res.overLimit ? '（超過52組）' : ''));
          })
          .withFailureHandler(err => {
            btn.disabled = false; btn.textContent = '💾 儲存';
            setStatus('儲存失敗', 'dirty');
            showToast('danger', '儲存失敗', err.message || String(err));
          })
          .saveGroupsToA3(groups, note);
      }
    },

    switchTab(tab) {
      currentTab = tab;
      ['needs', 'groups', 'board'].forEach(t => {
        document.getElementById('panel' + t.charAt(0).toUpperCase() + t.slice(1)).classList.toggle('hidden', t !== tab);
        document.getElementById('tab' + t.charAt(0).toUpperCase() + t.slice(1)).className = (t === tab)
          ? 'px-3 py-1.5 rounded-md font-bold whitespace-nowrap bg-indigo-600 text-white shadow-sm'
          : 'px-3 py-1.5 rounded-md font-medium whitespace-nowrap text-slate-600 hover:bg-slate-200/70';
      });
      this.renderAll();
    },

    renderAll() {
      if (currentTab === 'needs') this.renderNeedsTab();
      if (currentTab === 'groups') this.renderGroupsTab();
      if (currentTab === 'board') this.renderBoardTab();
    },

    renderNeedsTab() {
      const fGrade = document.getElementById('needsGradeFilter').value;
      const list = students.filter(s => fGrade === 'ALL' || s.grade === fGrade);
      const cols = BOOL_FIELDS.map(f => `<th class="py-2.5 px-1.5 text-center whitespace-nowrap">${f}</th>`).join('');
      const rows = list.map(s => {
        const checks = BOOL_FIELDS.map(f => `<td class="py-2 px-1.5 text-center"><input type="checkbox" ${s.flags && s.flags[f] ? 'checked' : ''} onchange="App.toggleNeed('${s.id}','${f}',this.checked)" class="w-4 h-4 rounded border-slate-300 text-indigo-600" /></td>`).join('');
        return `<tr class="hover:bg-slate-50">
          <td class="py-2 px-3 font-bold whitespace-nowrap text-sm">${s.label}</td>
          <td class="py-2 px-2 text-center text-slate-500 whitespace-nowrap text-sm">${s.cat || ''}</td>
          ${checks}
          <td class="py-2 px-2 min-w-[120px]"><input value="${s.teamText || ''}" onchange="App.updateTeamText('${s.id}',this.value)" placeholder="文字" class="w-full border border-slate-200 rounded px-2 py-1 text-xs" /></td>
        </tr>`;
      }).join('');
      document.getElementById('needsTableWrap').innerHTML = `<table class="w-full text-sm text-left border-collapse min-w-[860px]"><thead><tr class="bg-slate-50 border-b border-slate-200 text-slate-700"><th class="py-2.5 px-3">班級姓名</th><th class="py-2.5 px-2 text-center">障礙類別</th>${cols}<th class="py-2.5 px-2">專團(文字)</th></tr></thead><tbody class="divide-y divide-slate-100">${rows}</tbody></table>`;
    },

    toggleNeed(id, field, val) {
      const s = students.find(x => x.id === id);
      if (s) { s.flags = s.flags || {}; s.flags[field] = val; markDirty(); }
    },
    updateTeamText(id, val) {
      const s = students.find(x => x.id === id);
      if (s) { s.teamText = val; markDirty(); }
    },

    togglePasteBox() { document.getElementById('pasteBox').classList.toggle('hidden'); },
    cancelPreview() { previewRows = []; document.getElementById('previewBox').classList.add('hidden'); },

    splitStickyStudents(str) {
      if (!str) return [];
      const clean = str.replace(/[、,，\s]+/g, '');
      const matches = clean.match(/\d{3}[^0-9]+/g);
      if (matches && matches.length > 0) return matches.map(m => m.replace(/\(.*?\)|（.*?）/g, '').trim()).filter(Boolean);
      return str.split(/[、,，\s]+/).map(s => s.replace(/\(.*?\)|（.*?）/g, '').trim()).filter(Boolean);
    },

    parseLocalToPreview() {
      const raw = document.getElementById('pasteTextarea').value.trim();
      if (!raw) return showToast('info', '請先貼上文字', '');
      const defTea = document.getElementById('pasteDefaultTeacher').value.trim() || '未定';
      const defRoom = document.getElementById('pasteDefaultRoom').value.trim();
      previewRows = [];
      raw.split(/\r?\n/).map(l => l.trim()).filter(Boolean).forEach(line => {
        const parts = line.includes('\t') ? line.split('\t').map(p => p.trim()) : line.split(/[,，]/).map(p => p.trim());
        if (!parts[0]) return;
        let teacher = defTea, name = '', periods = '', room = defRoom, stuList = [];
        if (parts.length >= 2 && /^\d+$/.test(parts[1])) {
          name = parts[0]; periods = Number(parts[1]); stuList = this.splitStickyStudents(parts[2] || '');
        } else {
          teacher = parts[0] || defTea;
          name = parts[1] || '';
          periods = (parts[2] !== undefined && parts[2] !== '' && !isNaN(Number(parts[2]))) ? Number(parts[2]) : '';
          room = parts[3] || defRoom || teacherRoomMap[teacher] || '';
        }
        previewRows.push({ teacher, name, periods, room, students: stuList });
      });
      this.renderPreview();
    },

    parseWithAiToPreview() {
      const raw = document.getElementById('pasteTextarea').value.trim();
      if (!raw) return showToast('info', '請先貼上或口述文字', '');
      const btn = document.getElementById('btnAiClean');
      btn.disabled = true; btn.textContent = 'AI 清洗中...';
      const defTea = document.getElementById('pasteDefaultTeacher').value.trim() || '未定';
      const defRoom = document.getElementById('pasteDefaultRoom').value.trim();
      google.script.run
        .withSuccessHandler(arr => {
          btn.disabled = false; btn.textContent = '✨ AI 清洗並預覽';
          previewRows = (arr || []).map(x => ({
            teacher: x.teacher || defTea,
            name: x.name || '',
            periods: (x.periods === null || x.periods === undefined || x.periods === '') ? '' : Number(x.periods),
            room: x.room || defRoom || teacherRoomMap[x.teacher] || '',
            students: Array.isArray(x.students) ? x.students : []
          }));
          this.renderPreview();
        })
        .withFailureHandler(err => {
          btn.disabled = false; btn.textContent = '✨ AI 清洗並預覽';
          showToast('danger', 'AI 清洗失敗', err.message || String(err));
        })
        .cleanPasteWithAI(raw, students.map(s => s.label), defTea, defRoom);
    },

    renderPreview() {
      document.getElementById('previewBox').classList.remove('hidden');
      document.getElementById('previewCount').textContent = '共解析出 ' + previewRows.length + ' 組';
      const rowsHtml = previewRows.map(r => {
        const badP = (r.periods === '' || r.periods === null || isNaN(r.periods));
        const stuHtml = (r.students || []).map(st => {
          const ok = isKnownStudent(st);
          return `<span class="inline-block px-1.5 py-0.5 rounded mr-1 mb-0.5 ${ok ? 'bg-slate-100 text-slate-700' : 'bg-rose-100 text-rose-700 font-bold'}">${st}${ok ? '' : '?'}</span>`;
        }).join('');
        return `<tr class="border-b border-slate-100"><td class="p-2">${r.teacher}</td><td class="p-2 font-bold">${r.name || '<span class="text-rose-600">缺組名</span>'}</td><td class="p-2 text-center ${badP ? 'bg-rose-100 text-rose-700 font-bold' : ''}">${badP ? '缺節數' : r.periods}</td><td class="p-2">${r.room || ''}</td><td class="p-2">${stuHtml}</td></tr>`;
      }).join('');
      document.getElementById('previewTableWrap').innerHTML = `<table class="w-full text-xs text-left border-collapse"><thead><tr class="bg-slate-50 border-b"><th class="p-2">教師</th><th class="p-2">組名</th><th class="p-2 text-center">節數</th><th class="p-2">地點</th><th class="p-2">學生</th></tr></thead><tbody>${rowsHtml}</tbody></table>`;
    },

    commitPreview(replaceAll) {
      if (previewRows.length === 0) return;
      if (replaceAll && !confirm('確定清空舊組別並換成預覽內容？')) return;
      pushUndo();
      const mapped = previewRows.map((r, i) => ({
        id: 'G_' + Date.now() + '_' + i,
        note: '', teacher: r.teacher, name: r.name, subject: guessSubject(r.name),
        periods: r.periods, room: r.room || teacherRoomMap[r.teacher] || '',
        timeCode: '', timeText: '', students: r.students || []
      }));
      groups = replaceAll ? mapped : groups.concat(mapped);
      this.cancelPreview();
      document.getElementById('pasteTextarea').value = '';
      markDirty(); this.renderGroupsTab();
      showToast('success', '已匯入 ' + mapped.length + ' 組', '請記得按右上角「儲存」。');
    },

    renderGroupsTab() {
      document.getElementById('limitWarning').classList.toggle('hidden', groups.length <= 52);
      document.getElementById('groupsTableBody').innerHTML = groups.map((g, idx) => `
        <tr class="hover:bg-slate-50">
          <td class="py-2 px-1 text-center whitespace-nowrap">
            <button onclick="App.moveGroup(${idx},-1)" ${idx === 0 ? 'disabled' : ''} class="text-xs px-1 hover:bg-slate-200 disabled:opacity-25">▲</button>
            <button onclick="App.moveGroup(${idx},1)" ${idx === groups.length - 1 ? 'disabled' : ''} class="text-xs px-1 hover:bg-slate-200 disabled:opacity-25">▼</button>
          </td>
          <td class="py-2 px-1.5"><input value="${g.subject || ''}" onchange="App.updateGroupField(${idx},'subject',this.value)" class="w-full border border-slate-200 rounded px-2 py-1 text-sm bg-white" /></td>
          <td class="py-2 px-1.5"><input value="${g.name || ''}" onchange="App.updateGroupField(${idx},'name',this.value)" class="w-full border border-slate-200 rounded px-2 py-1 text-sm font-medium" /></td>
          <td class="py-2 px-1.5"><input value="${g.teacher || ''}" onchange="App.updateGroupField(${idx},'teacher',this.value)" class="w-full border border-slate-200 rounded px-2 py-1 text-sm bg-white" /></td>
          <td class="py-2 px-1.5"><input type="number" min="0" value="${g.periods === '' ? '' : g.periods}" onchange="App.updateGroupField(${idx},'periods',this.value===''?'':Number(this.value))" class="w-full border border-slate-200 rounded px-1 py-1 text-sm text-center ${g.periods===''?'bg-rose-50 border-rose-300':''}" /></td>
          <td class="py-2 px-1.5"><input value="${g.room || ''}" onchange="App.updateGroupField(${idx},'room',this.value)" class="w-full border border-slate-200 rounded px-1 py-1 text-sm text-center" /></td>
          <td class="py-2 px-1 text-center"><button onclick="App.deleteGroup(${idx})" class="text-slate-400 hover:text-rose-600 text-lg leading-none">×</button></td>
        </tr>
      `).join('');
    },

    updateGroupField(idx, field, val) {
      pushUndo(); groups[idx][field] = val;
      if (field === 'teacher' && !groups[idx].room && teacherRoomMap[val]) { groups[idx].room = teacherRoomMap[val]; this.renderGroupsTab(); }
      markDirty();
    },
    moveGroup(idx, delta) {
      const t = idx + delta;
      if (t < 0 || t >= groups.length) return;
      pushUndo(); const [item] = groups.splice(idx, 1); groups.splice(t, 0, item); markDirty(); this.renderGroupsTab();
    },
    quickAddGroup(subject) {
      pushUndo(); groups.push({ id: 'G_' + Date.now(), note: '', teacher: '', name: subject + '新組', subject, periods: '', room: '', timeCode: '', timeText: '', students: [] });
      markDirty(); this.renderGroupsTab();
    },
    deleteGroup(idx) {
      if (!confirm('確定刪除「' + groups[idx].name + '」嗎？')) return;
      pushUndo(); groups.splice(idx, 1); markDirty(); this.renderAll();
    },

    togglePool() {
      poolOpen = !poolOpen;
      document.getElementById('poolDrawer').classList.toggle('hidden', !poolOpen);
      document.getElementById('poolToggleIcon').textContent = poolOpen ? '🙈' : '👥';
      document.getElementById('poolToggleText').textContent = poolOpen ? '收起名單' : '展開名單';
    },
    setView(m) { viewMode = m; this.renderBoardTab(); },
    clearSelection() { selected = null; },
    isStudentInSubject(label, sub) { return groups.some(g => (sub === 'ALL' || g.subject === sub) && (g.students || []).includes(label)); },

    renderBoardTab() {
      document.getElementById('poolDrawer').classList.toggle('hidden', !poolOpen);
      document.getElementById('poolToggleIcon').textContent = poolOpen ? '🙈' : '👥';
      document.getElementById('poolToggleText').textContent = poolOpen ? '收起名單' : '展開名單';
      ['Teacher', 'Subject'].forEach(k => {
        document.getElementById('btnView' + k).className = viewMode === k.toLowerCase()
          ? 'px-2.5 py-1 rounded font-bold bg-indigo-600 text-white shadow-sm'
          : 'px-2.5 py-1 rounded font-medium text-slate-600 hover:bg-slate-200/70';
      });
      this.renderPool();
      this.renderBoard();
    },

    renderPool() {
      const fSub = document.getElementById('boardFilterSubject').value;
      const showAll = document.getElementById('showAllStudents').checked;
      const showCat = document.getElementById('showCat').checked;

      const filtered = students.filter(s => {
        if (fSub !== 'ALL') {
          if (!showAll && !(s.flags && s.flags[fSub])) return false;
          if (!showAll && this.isStudentInSubject(s.label, fSub)) return false;
        } else if (!showAll) {
          const hasUn = ['國文','英文','數學','生活','社交','巡迴','訓練'].some(n => s.flags && s.flags[n] && !this.isStudentInSubject(s.label, n));
          if (!hasUn) return false;
        }
        return true;
      });

      document.getElementById('poolTitle').textContent = showAll ? '全部名單' : (fSub === 'ALL' ? '未分組' : fSub);
      document.getElementById('poolCount').textContent = filtered.length;
      const drawer = document.getElementById('poolDrawer');
      const hint = document.getElementById('selectionHint');
      if (selected && selected.fromGroupIdx !== null) {
        drawer.classList.add('pool-return-ready'); hint.textContent = '點此吸回';
      } else if (selected) {
        drawer.classList.remove('pool-return-ready'); hint.textContent = '已選 ' + selected.label;
      } else {
        drawer.classList.remove('pool-return-ready'); hint.textContent = '點人→點組';
      }

      const wrap = document.getElementById('studentPool');
      wrap.innerHTML = '';
      if (filtered.length === 0) {
        wrap.innerHTML = '<div class="text-xs text-slate-400 italic py-3 text-center">已分完</div>';
        return;
      }
      filtered.forEach(s => {
        const isSel = selected && selected.label === s.label && selected.fromGroupIdx === null;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'w-full text-left px-1.5 py-1 rounded text-[13px] font-medium border truncate transition ' + (isSel ? 'selected-chip' : 'bg-slate-50 border-slate-200 hover:bg-indigo-50');
        btn.textContent = s.label + (showCat && s.cat ? '(' + s.cat.substring(0, 1) + ')' : '');
        btn.onclick = e => {
          e.stopPropagation();
          selected = isSel ? null : { label: s.label, fromGroupIdx: null };
          this.renderBoardTab();
        };
        wrap.appendChild(btn);
      });
    },

    renderBoard() {
      const fSub = document.getElementById('boardFilterSubject').value;
      const showCat = document.getElementById('showCat').checked;
      const indexed = groups.map((g, idx) => ({ ...g, _idx: idx })).filter(g => fSub === 'ALL' || g.subject === fSub);
      const container = document.getElementById('boardContainer');
      container.innerHTML = '';
      if (indexed.length === 0) {
        container.innerHTML = '<div class="w-full text-center text-base text-slate-400 py-10">目前篩選沒有組別</div>';
        return;
      }

      const keyField = viewMode === 'teacher' ? 'teacher' : 'subject';
      const keys = [...new Set(indexed.map(g => g[keyField] || '未指定'))];

      keys.forEach(k => {
        const gs = indexed.filter(g => (g[keyField] || '未指定') === k);
        const totalP = gs.reduce((sum, g) => sum + Number(g.periods || 0), 0);

        const colEl = document.createElement('section');
        colEl.className = 'w-48 sm:w-52 shrink-0 flex flex-col bg-slate-200/70 border border-slate-300 rounded-xl overflow-hidden shadow-sm';
        colEl.innerHTML = `
          <div class="px-2.5 py-2 bg-slate-800 text-white flex items-baseline justify-between gap-1">
            <h3 class="font-bold text-base truncate">${k}</h3>
            <span class="text-xs text-slate-300 shrink-0">${totalP}節</span>
          </div>
          <div class="p-1.5 space-y-1.5" data-col></div>
        `;

        const colWrap = colEl.querySelector('[data-col]');
        gs.forEach(g => {
          const members = g.students || [];
          const canReceive = selected && selected.fromGroupIdx !== g._idx;
          const card = document.createElement('div');
          card.className = 'bg-white border-2 border-slate-200 rounded-lg p-1.5 transition ' + (canReceive ? 'drop-ready' : '');
          card.onclick = e => {
            e.stopPropagation();
            if (selected && selected.fromGroupIdx !== g._idx) {
              this.moveStudent(selected.label, selected.fromGroupIdx, g._idx);
              selected = null;
              this.renderBoardTab();
            }
          };

          const metaText = viewMode === 'subject'
            ? `${g.teacher || '未定'} · ${g.periods === '' ? '?' : g.periods}節`
            : `${g.periods === '' ? '?' : g.periods}節`;

          card.innerHTML = `
            <div class="flex items-baseline justify-between gap-1 mb-1 pb-1 border-b border-slate-100">
              <div class="font-bold text-sm text-slate-900 truncate">${g.name}</div>
              <div class="text-xs text-slate-500 shrink-0">${metaText}</div>
            </div>
            <div class="grid grid-cols-2 gap-1 min-h-[22px]" data-members></div>
          `;

          const mWrap = card.querySelector('[data-members]');
          if (members.length === 0) {
            mWrap.innerHTML = `<span class="col-span-2 text-xs text-slate-400 italic text-center py-0.5">${canReceive ? '點此吸入' : '空'}</span>`;
          } else {
            members.forEach(label => {
              const isSel = selected && selected.label === label && selected.fromGroupIdx === g._idx;
              const c = showCat ? getStudentCat(label) : '';
              const chip = document.createElement('button');
              chip.type = 'button';
              chip.className = 'text-left px-1 py-0.5 rounded text-[13px] font-medium border truncate transition ' + (isSel ? 'selected-chip' : 'bg-slate-50 border-slate-200 hover:bg-indigo-50');
              chip.textContent = label + (c ? '(' + c + ')' : '');
              chip.onclick = e => {
                e.stopPropagation();
                selected = isSel ? null : { label: label, fromGroupIdx: g._idx };
                this.renderBoardTab();
              };
              mWrap.appendChild(chip);
            });
          }
          colWrap.appendChild(card);
        });
        container.appendChild(colEl);
      });
    },

    moveStudent(label, fromIdx, toIdx) {
      const target = groups[toIdx];
      if (!target) return;
      target.students = target.students || [];
      if (target.students.includes(label)) return showToast('info', '已在組內', label + ' 已在「' + target.name + '」');
      pushUndo();
      if (fromIdx !== null && groups[fromIdx] && groups[fromIdx].subject === target.subject) {
        groups[fromIdx].students = (groups[fromIdx].students || []).filter(s => s !== label);
      }
      target.students.push(label);
      markDirty();
      showToast('success', '已加入組別', label + ' → ' + target.name);
    },

    handlePoolBackgroundClick() {
      if (selected && selected.fromGroupIdx !== null) {
        pushUndo();
        const g = groups[selected.fromGroupIdx];
        g.students = (g.students || []).filter(s => s !== selected.label);
        markDirty(); selected = null; this.renderBoardTab();
        showToast('info', '已移回名單池', '誤按可點上方 ↩ 復原');
      }
    },
    handleBoardBackgroundClick(e) {
      if (e.target.id === 'boardContainer' || e.target.tagName === 'MAIN') this.handlePoolBackgroundClick();
    },

    openExportModal() { document.getElementById('exportModal').classList.remove('hidden'); document.getElementById('exportModal').classList.add('flex'); },
    closeExportModal() { document.getElementById('exportModal').classList.add('hidden'); document.getElementById('exportModal').classList.remove('flex'); },

    formatStuListHtml(list, perRow) {
      const wrapped = (list || []).map(st => `<span style="white-space:nowrap;">${st}</span>`);
      if (perRow === 1) return wrapped.join('<br>');
      const lines = [];
      for (let i = 0; i < wrapped.length; i += 2) lines.push(wrapped.slice(i, i + 2).join('　'));
      return lines.join('<br>');
    },
    formatStuListPlain(list, perRow) {
      if (perRow === 1) return (list || []).join('\n');
      const lines = [];
      for (let i = 0; i < (list || []).length; i += 2) lines.push(list.slice(i, i + 2).join('　'));
      return lines.join('\n');
    },
    buildGroupMatrix(targetGroups) {
      const teachers = [...new Set(targetGroups.map(g => g.teacher || '未定'))];
      const byT = {}; let maxR = 0;
      teachers.forEach(t => {
        const gs = targetGroups.filter(g => (g.teacher || '未定') === t);
        const total = gs.reduce((s, g) => s + Number(g.periods || 0), 0);
        byT[t] = { gs, total };
        if (gs.length > maxR) maxR = gs.length;
      });
      return { teachers, byT, maxR };
    },
    buildPageHtml(title, targetGroups, perRow, includePrinciples) {
      const { teachers, byT, maxR } = this.buildGroupMatrix(targetGroups);
      if (teachers.length === 0) return '';
      const tWidth = (100 / teachers.length).toFixed(2);
      let head = '<tr>' + teachers.map(t => `<th style="width:${tWidth}%; background:#e2e8f0; text-align:center;">${t}（${byT[t].total}節）</th>`).join('') + '</tr>';
      let body = '';
      for (let r = 0; r < maxR; r++) {
        body += '<tr>' + teachers.map(t => {
          const g = byT[t].gs[r];
          if (!g) return '<td></td>';
          return `<td style="vertical-align:top;"><b>${g.name}</b>（${g.periods || 0}節）<br>${this.formatStuListHtml(g.students, perRow)}</td>`;
        }).join('') + '</tr>';
      }
      const pHtml = includePrinciples ? `<p style="font-size:10pt; margin-top:8px;">排課原則：1.以國英數為主，社會及輔導課不抽。2.三年級不抽輔導課。3.特殊抽課請依個別需求協調。</p>` : '';
      return `<h2 style="text-align:center; font-size:15pt; margin:0 0 8px 0;">${title}</h2><table style="width:100%; border-collapse:collapse; table-layout:fixed; font-size:10pt;"><thead>${head}</thead><tbody>${body}</tbody></table>${pHtml}`;
    },
    buildSupportSummaryHtml(perRow) {
      const rows = SUPPORT_FIELDS.map(f => {
        const list = students.filter(s => s.flags && s.flags[f]).map(s => s.label);
        return `<tr><th style="width:20%; background:#f1f5f9;">${f}</th><td>${list.length ? this.formatStuListHtml(list, perRow) : '（無）'}</td></tr>`;
      }).join('');
      const teamList = students.filter(s => s.teamText).map(s => `${s.label}(${s.teamText})`);
      const teamRow = `<tr><th style="width:20%; background:#f1f5f9;">專業團隊</th><td>${teamList.length ? this.formatStuListHtml(teamList, perRow) : '（無）'}</td></tr>`;
      return `<h3 style="font-size:12pt; margin:14px 0 6px 0;">支持性服務名單彙整</h3><table style="width:100%; border-collapse:collapse; font-size:10pt;"><tbody>${rows}${teamRow}</tbody></table>`;
    },

    doPrint() {
      const p1 = document.getElementById('expP1').checked;
      const p2 = document.getElementById('expP2').checked;
      const p3 = document.getElementById('expP3').checked;
      const perRow = Number(document.querySelector('input[name="stuPerRow"]:checked').value);
      let html = '';
      if (p1) {
        const th = '<tr><th>班級姓名</th><th>障礙類別</th>' + BOOL_FIELDS.map(f => `<th>${f}</th>`).join('') + '<th>專團</th></tr>';
        const tb = students.map(s => '<tr><td style="white-space:nowrap;">' + s.label + '</td><td style="white-space:nowrap;">' + (s.cat || '') + '</td>' + BOOL_FIELDS.map(f => `<td style="text-align:center;">${s.flags && s.flags[f] ? '✓' : ''}</td>`).join('') + '<td>' + (s.teamText || '') + '</td></tr>').join('');
        html += `<div class="page-block"><h2 style="text-align:center; font-size:15pt; margin:0 0 8px 0;">115-1 學生需求與特教服務總表</h2><table style="width:100%; border-collapse:collapse; font-size:9pt;"><thead>${th}</thead><tbody>${tb}</tbody></table></div>`;
      }
      if (p2) html += `<div class="page-block">${this.buildPageHtml('115-1 異想教室課程分組表（六月主科）', groups.filter(g => JUNE_SUBJECTS.includes(g.subject)), perRow, true)}</div>`;
      if (p3) {
        const septGroups = groups.filter(g => !JUNE_SUBJECTS.includes(g.subject));
        html += `<div class="page-block">${this.buildPageHtml('115-1 支持性服務（訓練）與巡迴輔導', septGroups, perRow, false)}${this.buildSupportSummaryHtml(perRow)}</div>`;
      }
      this.closeExportModal();
      const win = window.open('', '_blank', 'width=850,height=1000');
      if (!win) return showToast('danger', '瀏覽器擋住彈出視窗', '請允許彈出視窗後再試一次。');
      win.document.write(`<!DOCTYPE html><html><head><meta charset="UTF-8"><style>@page{size:A4 portrait;margin:8mm;}body{font-family:"Microsoft JhengHei",sans-serif;color:#000;}table,th,td{border:1px solid #333;}th,td{padding:4px 5px;}.page-block{page-break-after:always;}.page-block:last-child{page-break-after:auto;}</style></head><body>${html}</body></html>`);
      win.document.close(); win.focus();
      setTimeout(() => win.print(), 300);
    },

    doRealDocx() {
      const p1 = document.getElementById('expP1').checked;
      const p2 = document.getElementById('expP2').checked;
      const p3 = document.getElementById('expP3').checked;
      const perRow = Number(document.querySelector('input[name="stuPerRow"]:checked').value);
      const pagesData = [];

      if (p1) {
        const rows = [['班級姓名', '障礙類別', ...BOOL_FIELDS, '專團']];
        students.forEach(s => rows.push([s.label, s.cat || '', ...BOOL_FIELDS.map(f => s.flags && s.flags[f] ? '✓' : ''), s.teamText || '']));
        pagesData.push({ heading: '115-1 學生需求與特教服務總表', rows });
      }
      const addGroupPage = (title, gs, foot) => {
        const { teachers, byT, maxR } = this.buildGroupMatrix(gs);
        if (teachers.length === 0) return null;
        const rows = [teachers.map(t => `${t}（${byT[t].total}節）`)];
        for (let r = 0; r < maxR; r++) {
          rows.push(teachers.map(t => {
            const g = byT[t].gs[r];
            return g ? `${g.name}（${g.periods || 0}節）\n${this.formatStuListPlain(g.students, perRow)}` : '';
          }));
        }
        return { heading: title, rows, footerNote: foot };
      };
      if (p2) {
        const pg = addGroupPage('115-1 異想教室課程分組表（六月主科）', groups.filter(g => JUNE_SUBJECTS.includes(g.subject)), '排課原則：1.以國英數為主，社會及輔導課不抽。2.三年級不抽輔導課。3.特殊抽課請依個別需求協調。');
        if (pg) pagesData.push(pg);
      }
      if (p3) {
        const septGroups = groups.filter(g => !JUNE_SUBJECTS.includes(g.subject));
        const pg = addGroupPage('115-1 支持性服務（訓練）與巡迴輔導', septGroups, '');
        if (pg) pagesData.push(pg);
        const sRows = [['支持性服務項目', '學生名單']];
        SUPPORT_FIELDS.forEach(f => {
          const list = students.filter(s => s.flags && s.flags[f]).map(s => s.label);
          sRows.push([f, list.length ? this.formatStuListPlain(list, perRow) : '（無）']);
        });
        const teamList = students.filter(s => s.teamText).map(s => `${s.label}(${s.teamText})`);
        sRows.push(['專業團隊', teamList.length ? this.formatStuListPlain(teamList, perRow) : '（無）']);
        pagesData.push({ heading: '115-1 支持性服務名單彙整', rows: sRows });
      }

      const btn = document.getElementById('btnDocx');
      btn.disabled = true; btn.textContent = '產生中...';
      google.script.run
        .withSuccessHandler(res => {
          btn.disabled = false; btn.textContent = '📄 下載真 .docx';
          const link = document.createElement('a');
          link.href = 'data:application/vnd.openxmlformats-officedocument.wordprocessingml.document;base64,' + res.base64;
          link.download = res.filename;
          document.body.appendChild(link); link.click(); document.body.removeChild(link);
          this.closeExportModal();
          showToast('success', '已下載 Word 檔', '暫存 Google 文件已自動丟垃圾桶。');
        })
        .withFailureHandler(err => {
          btn.disabled = false; btn.textContent = '📄 下載真 .docx';
          showToast('danger', '產生失敗', err.message || String(err));
        })
        .exportRealDocx('115-1異想教室分組與需求表', pagesData);
    }
  };

  window.addEventListener('DOMContentLoaded', () => {
    App.switchTab('board');
    App.loadData(false);
  });
})();
