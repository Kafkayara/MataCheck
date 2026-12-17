(() => {
  let count = 0;
  const assert = (value, message) => { if (!value) throw Error(message); count++; };
  const root = document.querySelector('#mata');
  const find = selector => root.querySelector(selector);
  const click = selector => { const e = find(selector); assert(e, 'Missing '+selector); e.click(); };
  const check = (selector, value = true) => {
    const e = find(selector); e.checked = value;
    e.dispatchEvent(new Event('change', { bubbles: true }));
  };
  const screen = n => assert(root.dataset.screen === String(n), 'Expected screen '+n);
  const fit = () => assert(document.documentElement.scrollWidth <= innerWidth, 'Overflow on screen '+root.dataset.screen);
  // Capture download contents synchronously while retaining the browser's real Blob.
  const verifyTextExport = expectedResponses => {
    const OriginalBlob=window.Blob,originalClick=HTMLAnchorElement.prototype.click;
    let contents,filename;
    try{
      window.Blob=class extends OriginalBlob {
        constructor(parts,options){super(parts,options);contents=parts.join('');}
      };
      HTMLAnchorElement.prototype.click=function(){filename=this.download;};
      click('#download-summary');
      const report=find('#session-report');
      assert(contents==='\uFEFFMataCheck - Catatan simulasi\nBukan pemeriksaan mata atau resep.\n\n'+report.innerText,'Export differs from visible session report');
      assert(filename==='MataCheck-catatan-simulasi.txt','Export filename missing');
      assert(report.querySelectorAll('.response-log li').length===expectedResponses,'Export report has wrong response count');
      for(const row of report.querySelectorAll('.response-log li'))assert(contents.includes(row.innerText),'Export lost a symbol/response pair');
      for(const selector of ['#timing-help','#session-coverage','#session-start','#session-end','#session-age','#calibration-evidence','#stimulus-evidence','#preview-evidence','#session-quality','#quality-resets'])assert(contents.includes(find(selector).innerText),'Export missing '+selector);
      const warning=find('#incomplete-session');
      if(warning)assert(contents.includes(warning.innerText),'Export lost incomplete-session warning');
      assert(!report.querySelector('button'),'Export report contains controls');
      const id=find('#session-id').textContent;
      assert(/^mc-[a-f0-9]{24}$/.test(id),'Invalid session ID');
      click('#download-json');
      const data=JSON.parse(contents);
      assert(data.sessionId===id && filename==='MataCheck-'+id+'.json','JSON identifier mismatch');
      assert(data.totalResponses===expectedResponses && data.status===(expectedResponses===6?'complete':'partial'),'Wrong export status');
      assert(!/ageInput|startedAt|completedAt|snapshot|distanceMm|correctionLabel/.test(contents) && !Object.hasOwn(data,'age'),'Private details exported');
      click('#download-csv');
      assert(filename==='MataCheck-'+id+'.csv' && contents.startsWith('\uFEFF'),'CSV filename or BOM missing');
      const [columns,...rows]=contents.slice(1).trimEnd().split('\r\n').map(line=>line.split(','));
      const field=(row,name)=>row[columns.indexOf(name)];
      assert(rows.length===expectedResponses+2 && rows.every(row=>field(row,'session_id')===id && row.length===columns.length),'Invalid CSV layout');
      const displayed=[...report.querySelectorAll('.response-log li')];
      let position=0;
      for(const eye of data.eyes){
        const group=rows.filter(row=>field(row,'eye')===eye.eye);
        assert(group.length===eye.trials.length+1 && field(group[0],'row_type')==='eye' && Number(field(group[0],'missing'))===eye.missing,'CSV eye summary mismatch');
        for(const t of eye.trials){
          const row=group[t.number], visible=displayed[position++];
          assert(field(row,'symbol')===t.symbol && field(row,'response')===t.response && field(row,'active_ms')===String(t.activeMs??''),'CSV trial mismatch');
          assert(visible.querySelector('.trial-symbol strong').textContent.toLowerCase()===t.symbol && visible.querySelector('.trial-response strong').textContent.toLowerCase()===t.response,'JSON differs from report');
        }
      }
      assert(position===expectedResponses,'Structured export lost responses');

    }finally{window.Blob=OriginalBlob;HTMLAnchorElement.prototype.click=originalClick;}
  };
  const eyeGuide = active => {
    const left=find('[data-eye="kiri"]'),right=find('[data-eye="kanan"]');
    assert(left&&right,'Eye guide missing');
    assert(left.getBoundingClientRect().right<=right.getBoundingClientRect().left,'Eye cards must stay left/right');
    assert(left.getBoundingClientRect().top===right.getBoundingClientRect().top,'Eye cards stacked');
    assert(left.classList.contains('eye-open')===(active==='kiri'),'Left eye state wrong');
    assert(right.classList.contains('eye-open')===(active==='kanan'),'Right eye state wrong');
  };
  const heading = () => {
    assert(document.activeElement === find('h1'), 'Heading focus lost');
    assert(getComputedStyle(find('h1')).outlineStyle==='none','Heading has a distracting focus outline');
  };
  const attempt = n => {
    const button = document.createElement('button'); button.dataset.go = String(n);
    root.append(button); button.click(); button.remove();
  };
  try {
    assert(window.__privacyAudit,'Privacy guard was not installed');
    screen(0); fit(); assert(!find('nav'), 'Reviewer navigation present');
    for (const n of [-1,9,1.5,'NaN',2,3,4,5,6,7]) { attempt(n); screen(0); }
    click('[data-go="1"]'); screen(1); heading(); fit();
    assert(find('[role="progressbar"]').getAttribute('aria-valuenow')==='1','Missing accessible progress');
    assert(document.title.includes('Pemeriksaan awal'),'Wrong page title');
    assert(find('#next').getAttribute('aria-describedby')==='screening-status' && find('#screening-status').textContent.includes('keluhan'),'Screening blocker unclear');
    assert(find('#next').disabled, 'Empty form allowed');
    assert(find('#age').offsetHeight>=44 && find('#age').getBoundingClientRect().top>=find('label[for="age"]').getBoundingClientRect().bottom,'Age input overlaps label or is too small');
    assert(find('#age')?.value==='','New session retained age');
    assert(find('#correction')?.value==='unrecorded','Screening correction missing or retained from old session');
    assert(find('#correction').compareDocumentPosition(find('#consent'))&Node.DOCUMENT_POSITION_FOLLOWING,'Correction must precede screening consent');
    find('#correction').value='contacts';find('#correction').dispatchEvent(new Event('change',{bubbles:true}));
    assert(find('#next').disabled,'Correction bypassed empty screening');
    check('[value="yes"]'); check('#consent');
    assert(!find('#stop').hidden, 'Stop message missing');
    assert(find('#next').disabled, 'Symptoms allowed');
    assert(find('#age').disabled&&find('#consent').disabled,'Stopped screening remains editable');
    assert(document.activeElement===find('#stop'),'Stop explanation did not receive focus');
    for (const n of [2,3,4,5,6,7]) { attempt(n); screen(1); }
    check('[value="no"]');check('#consent');attempt(2);screen(1);
    assert(find('#next').disabled,'Changing an answer resumed stopped screening');
    click('#screening-restart');screen(1);
    assert(!find('[name=condition]:checked')&&!find('#consent').checked,'New screening retained answers');
    assert(!find('#age').disabled&&!find('#screening-restart'),'New screening remained locked');
    find('#correction').value='contacts';find('#correction').dispatchEvent(new Event('change',{bubbles:true}));
    check('[value="no"]'); check('#consent', false);
    assert(find('#screening-status').textContent.includes('persetujuan'),'Missing consent prompt');
    assert(find('#next').disabled, 'Consent missing');
    check('#consent');
    find('#age').value='2.5';find('#age').dispatchEvent(new Event('input',{bubbles:true}));
    assert(find('#next').disabled&&find('#age-error').textContent,'Malformed age allowed');
    assert(find('#age').getAttribute('aria-invalid')==='true','Invalid age not announced');
    check('#consent',false);check('#consent');attempt(2);screen(1);
    find('#age').value='24';find('#age').dispatchEvent(new Event('input',{bubbles:true}));
    assert(find('#age').getAttribute('aria-invalid')==='false','Age error retained');
    click('#next'); screen(2); fit();
    assert(!find('#mode-guide') && !find('.setup') && find('.mode-hint'),'Mode-specific instructions shown before selection');
    assert(find('#next').getAttribute('aria-describedby')==='preparation-status','Missing preparation guidance');
    assert(find('#preparation-status').textContent.includes('Pilih cara'),'Missing mode explanation');
    assert(find('#cal-open').compareDocumentPosition(find('#next'))&Node.DOCUMENT_POSITION_FOLLOWING,'Continue appears before optional setup');
    attempt(3); screen(2); check('[name=mode][value=helper]'); check('.setup');
    assert(find('#mode-guide').textContent.includes('Pendamping'),'Missing helper instructions');
    assert(find('#correction').value==='contacts','First mode choice lost screening correction');
    assert(find('#next').disabled, 'Only one preparation accepted');
    check('label.check:nth-of-type(2) .setup');
    find('#correction').value='glasses';find('#correction').dispatchEvent(new Event('change',{bubbles:true}));
    click('#distance-open');assert(find('#next').disabled,'Distance editing allowed practice');
    assert(find('#preparation-status').textContent.includes('catatan jarak'),'Missing unfinished distance explanation');
    click('#distance-save');assert(find('#distance-error').textContent.includes('positif'),'Empty distance accepted');
    find('#distance-cm').value='150,5';click('#distance-save');assert(find('#distance-error').textContent.includes('ketiga'),'Distance accepted without confirmations');
    check('#distance-measured');check('#distance-stable');check('#distance-input');
    window.dispatchEvent(new Event('blur'));
    assert(['distance-measured','distance-stable','distance-input'].every(id=>!find('#'+id).checked),'Interrupted distance retained confirmations');
    assert(find('#distance-cm').value==='150,5','Interrupted distance lost typed value');
    assert(find('#distance-error').textContent.includes('terhenti'),'Interrupted distance has no explanation');
    click('#distance-save');assert(find('#distance-cm')&&find('#next').disabled,'Interrupted distance allowed continuation');
    check('#distance-measured');check('#distance-stable');check('#distance-input');click('#distance-save');
    assert(find('#distance-open').textContent==='Ubah catatan jarak','Distance not saved');
    click('#distance-open');
    assert(find('#distance-cm').value==='150,5','Editor did not prefill saved distance');
    find('#distance-cm').value='200';click('#distance-cancel');
    assert(document.activeElement===find('#distance-open'),'Cancel did not return focus to the distance editor button');
    click('#distance-open');assert(find('#distance-cm').value==='150,5','Cancelled edit changed saved distance');
    click('[data-go="1"]');
    assert(find('#correction').value==='glasses','Returning to screening lost edited correction');
    assert(find('#age').value==='24','Returning to screening lost age');
    assert(find('[value="no"]').checked && find('#consent').checked, 'Initial form lost');
    click('#next');
    assert([...root.querySelectorAll('.setup')].every(e=>e.checked), 'Preparation lost');
    click('#next'); screen(6); fit();
    assert(!find('#size'), 'Calibration slider present');
    attempt(3); screen(6);
    click('[data-practice="atas"]'); assert(find('#next').disabled, 'Wrong practice unlocked');
    click('[data-practice="kanan"]'); assert(!find('#next').disabled, 'Practice did not unlock');
    click('[data-practice="kiri"]');assert(find('#next').disabled,'Wrong retry after success retained practice');
    click('[data-practice="kanan"]');assert(!find('#next').disabled,'Practice did not recover');
    window.dispatchEvent(new Event('blur'));assert(find('#next').disabled,'Interrupted practice retained readiness');
    assert(find('#practice-feedback').textContent.includes('meninggalkan halaman atau jendela'),'Practice reset has no explanation');
    window.dispatchEvent(new Event('focus'));assert(document.activeElement===find('[data-practice="kanan"]'),'Practice recovery lost focus');
    click('[data-practice="atas"]');assert(find('#next').disabled,'Wrong retry unlocked practice');
    click('[data-practice="kanan"]');assert(!find('#next').disabled,'Correct retry did not unlock practice');
    assert(!find('#practice-feedback').textContent.includes('terhenti'),'Successful practice retained interruption message');
    click('#next'); screen(3); fit();
    attempt(4); screen(3); attempt(5); screen(3);
    const recordedPairs=[];
    for (let eye = 3; eye <= 4; eye++) {
      screen(eye);
      if(eye===3){eyeGuide('kanan');assert(find('#ready')&&!find('[data-answer]'),'Right eye confirmation skipped');click('#ready');}
      else {assert(!find('#ready')&&find('[data-answer]'),'Left eye asks for a duplicate confirmation');assert(find('.step-label').textContent.includes('Langkah 5 dari 6'),'Left eye progress incorrect');}
      heading(); fit();
      assert([...root.querySelectorAll('.pad button')].every(b=>b.offsetWidth>=44 && b.offsetHeight>=44),'Direction buttons too small');
      const symbolRect=find('.demo-e').getBoundingClientRect();
      const padRect=find('.pad').getBoundingClientRect();
      assert(symbolRect.top>=0 && symbolRect.bottom<=innerHeight && padRect.top>=0 && padRect.bottom<=innerHeight,'Symbol and pad separated: '+JSON.stringify([symbolRect.top,symbolRect.bottom,padRect.top,padRect.bottom,innerHeight]));
      const progress = find('.kicker').textContent;
      assert(find('.demo-e')?.getAttribute('viewBox')==='0 0 5 5','Geometric symbol missing');
      assert(find('.demo-e').getBoundingClientRect().width===120,'Demo symbol resized');
      if(eye===3){
        const demo=find('.demo-e');
        demo.style.width='100px';click('[data-answer="atas"]');
        assert(!find('#symbol-error').hidden && find('.kicker').textContent===progress,'Wrong size accepted an answer');
        demo.style.removeProperty('width');
        find('[data-answer="atas"]').dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1}));
        const afterFirst=find('.kicker').textContent;
        find('[data-answer="atas"]').dispatchEvent(new MouseEvent('click',{bubbles:true,detail:2}));
        find('[data-answer="atas"]').dispatchEvent(new MouseEvent('click',{bubbles:true,detail:1}));
        assert(find('.kicker').textContent===afterFirst,'Double click answered another symbol');
        let nativeRepeated=false;const heldEnter=new KeyboardEvent('keydown',{key:'Enter',repeat:true,bubbles:true,cancelable:true});
        find('[data-answer="atas"]').dispatchEvent(heldEnter);nativeRepeated=heldEnter.defaultPrevented;
        assert(nativeRepeated,'Held Enter native click not blocked');
      }else click('[data-answer="atas"]');
      if(eye===3)window.dispatchEvent(new Event('blur'));
      else{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.dispatchEvent(new Event('visibilitychange'));delete document.hidden;}
      assert(!find('.symbol b'),'Interruption left symbol visible');
      assert(find('#pause').textContent==='Ulangi mata ini','Interruption missing explicit restart');
      Object.defineProperty(document,'hidden',{configurable:true,value:true});
      document.dispatchEvent(new Event('visibilitychange'));delete document.hidden;
      window.dispatchEvent(new Event('focus'));assert(document.activeElement===find('#pause'),'Interruption recovery focus missing');
      for(const key of ['Enter',' ']){
        const held=new KeyboardEvent('keydown',{key,repeat:true,bubbles:true,cancelable:true});
        find('#pause').dispatchEvent(held);
        assert(held.defaultPrevented,'Held activation can restart an interrupted eye');
        assert(find('#pause').textContent==='Ulangi mata ini','Held activation restarted the eye');
      }
      assert([...root.querySelectorAll('[data-answer]')].every(e=>e.disabled),'Interruption accepted responses');
      click('#pause');
      assert(find('.kicker').textContent===progress,'Interrupted eye did not restart at first trial');
      const orientation=find('.demo-e').style.transform;
      click('#pause'); fit();
      assert(document.activeElement.id === 'pause', 'Pause focus lost');
      for(const key of ['Enter',' ']){
        const held=new KeyboardEvent('keydown',{key,repeat:true,bubbles:true,cancelable:true});
        find('#pause').dispatchEvent(held);
        assert(held.defaultPrevented,'Held activation can resume a paused eye');
        assert(find('#pause').textContent==='Lanjutkan','Held activation resumed the eye');
      }
      assert([...root.querySelectorAll('[data-answer]')].every(e=>e.disabled), 'Paused answers enabled');
      assert(!find('.symbol b'), 'Paused symbol visible');
      click('[data-answer="kanan"]');
      assert(find('.kicker').textContent === progress, 'Pause advanced trial');
      click('#pause'); assert(document.activeElement.id === 'pause', 'Resume focus lost');
      assert(find('.kicker').textContent === progress, 'Resume advanced trial');
      assert(find('.demo-e').style.transform===orientation,'Manual pause changed stimulus');
      for (const answer of ['atas','tidak terlihat','kiri']) {
        const degrees=Number(find('.demo-e').style.transform.match(/rotate\((\d+)deg\)/)[1]);
        recordedPairs.push({symbol:['Kanan','Bawah','Kiri','Atas'][degrees/90],response:answer.charAt(0).toUpperCase()+answer.slice(1)});
        click('[data-answer="'+answer+'"]'); fit();
        if (answer !== 'kiri') assert(document.activeElement.dataset.answer === answer, 'Answer focus lost');
      }
      heading();
      if(eye===3){
        screen(7);eyeGuide('kiri');fit();attempt(4);screen(7);
        assert(find('#next').disabled,'Switch confirmation missing');
        check('#switch-eye');window.dispatchEvent(new Event('blur'));
        assert(find('#next').disabled&&!find('#switch-eye').checked,'Interrupted switch remained confirmed');
        assert(find('#switch-status').textContent.includes('centang ulang'),'Missing switch recovery explanation');
        window.dispatchEvent(new Event('focus'));
        assert(document.activeElement===find('#switch-eye'),'Switch recovery did not focus the confirmation');
        check('#switch-eye');click('#next');screen(4);
      }
    }
    screen(5); fit(); assert(root.querySelectorAll('.response-log li').length===6,'Wrong response log');
    assert(find('#session-quality').textContent.includes('150.5 cm'),'Summary lost distance');
    [...root.querySelectorAll('.response-log li')].forEach((row,i)=>{
      assert(row.querySelector('.trial-symbol strong').textContent===recordedPairs[i].symbol,'Summary symbol differs from actual stimulus');
      assert(row.querySelector('.trial-response strong').textContent===recordedPairs[i].response,'Summary response differs from submitted answer');
    });
    assert(!find('#quality-resets li'),'Initial preparation incorrectly counted as discarded responses');
    const started=find('#session-start').getAttribute('datetime'),ended=find('#session-end').getAttribute('datetime');
    assert(Number.isFinite(Date.parse(started))&&Number.isFinite(Date.parse(ended)),'Missing session timestamps');
    assert(find('#session-metadata').textContent.includes('jam perangkat'),'Missing device-clock explanation');
    assert(find('#session-quality').textContent.includes('Memakai kacamata'),'Summary lost correction');
    assert(find('#session-age').textContent.includes('24 tahun penuh'),'Summary lost age');
      assert(find('#interruption-summary').textContent.includes('mata kanan 1 kali; mata kiri 1 kali'),'Wrong interruption counts');
      for(const title of ['Pengamatan','Kualitas sesi','Makna catatan','Tindak lanjut'])assert([...root.querySelectorAll('h2')].some(e=>e.textContent===title),'Missing summary section: '+title);
    assert([...root.querySelectorAll('.results strong')].every(e=>e.textContent==='3 dari 3 respons'), 'Wrong counts');
    assert(find('#session-coverage').textContent.includes('Semua 6 respons'),'Missing complete session coverage');
    assert(find('#timing-help').textContent.includes('pendamping'),'Helper timing has no explanation');
    for(const eye of root.querySelectorAll('.response-log section')){
      assert(eye.querySelector('.eye-status').textContent==='Lengkap','Complete eye marked partial');
      assert([...eye.querySelectorAll('dd')].map(cell=>cell.textContent).join(',')==='2,1,0','Unseen response counted as missing');
      const times=[...eye.querySelectorAll('.trial-time')];
      assert(times.length===3 && times.every(t=>/Waktu aktif: [0-9]+ ms/.test(t.textContent)),'Missing active time');
      assert(times[0].textContent.includes('Jeda 1 kali') && !times[1].textContent.includes('Jeda'),'Manual pause attributed to wrong trial');
    }
    assert(!find('#incomplete-session'),'Completed helper session marked incomplete');
    assert(!find('#end-session'),'Completed session still offers early stop');
    verifyTextExport(6);
    const firstSessionId=find('#session-id').textContent;
    const frozenReport=find('#session-report').innerText;
    for(const target of [1,2,3,4,6,7,8]){attempt(target);screen(5);}
    assert(find('#session-report').innerText===frozenReport,'Completed report changed after rejected navigation');
    click('[data-go="0"]');screen(0);click('[data-go="5"]');screen(5);
    assert(find('#session-report').innerText===frozenReport,'Reopening a completed report changed its contents');
    // Verify DOM wiring without starting a real download or opening a print dialog.
    const originalCreate=URL.createObjectURL,originalClick=HTMLAnchorElement.prototype.click,originalPrint=window.print;
    let exportedBlob,downloadName,printCalls=0;
    try{
      URL.createObjectURL=blob=>{exportedBlob=blob;return originalCreate.call(URL,blob);};
      HTMLAnchorElement.prototype.click=function(){downloadName=this.download;};
      window.print=()=>printCalls++;
      click('#download-summary');assert(exportedBlob?.size>200,'Empty export');assert(downloadName==='MataCheck-catatan-simulasi.txt','Export filename missing');
      assert(find('#export-status').textContent.includes('Permintaan unduh'),'Download status missing');
      click('#print-summary');assert(printCalls===1,'Print action not connected');
      assert(!find('#session-report').querySelector('button'),'Controls leaked into exported report');
      assert(find('#session-start').getAttribute('datetime')===started&&find('#session-end').getAttribute('datetime')===ended,'Export changed session time');
    }finally{URL.createObjectURL=originalCreate;HTMLAnchorElement.prototype.click=originalClick;window.print=originalPrint;}
    click('#restart'); screen(1);
    assert(find('#age').value==='','Restart retained age');
    assert(!find('#consent').checked && !find('[name=condition]:checked'), 'Restart retained form');
    attempt(5); screen(1);
    check('[value="no"]'); check('#consent'); click('#next');
    assert([...root.querySelectorAll('.setup')].every(e=>!e.checked), 'Restart retained preparation');
    check('[name=mode][value=helper]'); check('.setup'); check('label.check:nth-of-type(2) .setup'); click('#next');
    screen(6); assert(find('#next').disabled, 'Restart retained practice'); click('[data-practice="kanan"]'); click('#next'); click('#ready'); click('[data-answer="kanan"]'); click('#clear-session');
    screen(0); click('[data-go="1"]');
    assert(!find('#consent').checked && !find('[name=condition]:checked'), 'Clear retained form');
    attempt(5); screen(1);
    check('[value="no"]'); check('#consent'); click('#next');
    assert([...root.querySelectorAll('.setup')].every(e=>!e.checked), 'Clear retained preparation');
    attempt(4); screen(2); click('#clear-session'); screen(0); fit();
    // Solo mode: actual DOM events, held keys, pause and both eyes.
    click('[data-go="1"]');check('[value="no"]');check('#consent');click('#next');
    check('[name=mode][value=solo]');check('.setup');check('label.check:nth-of-type(2) .setup');click('#next');screen(6);
    // Real keyboard events start at the focused element and bubble to document.
    const key=(value,release=true)=>{document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:value,bubbles:true}));if(release)document.activeElement.dispatchEvent(new KeyboardEvent('keyup',{key:value,bubbles:true}));};
    key('ArrowRight');assert(!find('#next').disabled,'Solo practice failed');click('#next');click('#ready');screen(3);
    key('ArrowUp',false);const progress=find('.kicker').textContent;key('ArrowUp');assert(find('.kicker').textContent===progress,'Held key advanced');
    key('p');key('ArrowDown');assert(find('.kicker').textContent===progress,'Paused key advanced');key('p');
    key('n');key('ArrowLeft');screen(7);check('#switch-eye');click('#next');assert(!find('#ready')&&find('[data-answer]'),'Solo left eye asks for duplicate confirmation');
    key('ArrowUp');key('ArrowRight');key('n');screen(5);fit();
    assert(root.querySelectorAll('.response-log li').length===6,'Solo summary missing');
    assert(!find('#incomplete-session'),'Completed solo session marked incomplete');
    verifyTextExport(6);
    assert(find('#session-quality').textContent.includes('belum dicatat'),'Restart retained distance');
    assert(find('#session-quality').textContent.includes('Tidak dicatat'),'Restart retained correction');
      assert(find('#interruption-summary').textContent.includes('mata kanan 0 kali; mata kiri 0 kali'),'Restart retained interruption counts');
    click('#restart');check('[value="no"]');check('#consent');click('#next');
    assert(!find('[name=mode]:checked'),'Reset retained mode');
    check('[name=mode][value=solo]');check('.setup');check('label.check:nth-of-type(2) .setup');click('#next');key('ArrowRight');click('[data-go="2"]');
    check('[name=mode][value=helper]');assert([...root.querySelectorAll('.setup')].every(e=>!e.checked),'Mode change retained preparation');attempt(3);screen(2);click('#clear-session');screen(0);
    // Calibration uses synthetic measurements here; physical accuracy requires a ruler.
    click('[data-go="1"]');check('[value="no"]');check('#consent');click('#next');
    check('[name=mode][value=solo]');check('.setup');check('label.check:nth-of-type(2) .setup');
    click('#cal-open');screen(8);fit();
    const width=find('#cal-width');
    width.value='900';width.dispatchEvent(new Event('input',{bubbles:true}));
    assert(find('.cal-line').getBoundingClientRect().width===912,'Ruler shrank to fit');
    assert(find('#cal-match').disabled===(find('#cal-area').clientWidth<912),'Clipped ruler accepted');
    click('#cal-reset');
    const adjust=find('[data-cal-adjust="1"]');adjust.focus();adjust.click();
    assert(document.activeElement===adjust && width.value==='301','Adjustment lost focus or wrong increment');
    const match=()=>{const slider=find('#cal-width');slider.value='200';slider.dispatchEvent(new Event('input',{bubbles:true}));assert(!find('#cal-match').disabled,'Fitting calibration line blocked');click('#cal-match');};
    match();window.dispatchEvent(new Event('blur'));assert(find('#cal-message').textContent.includes('terhenti'),'Partial calibration survived interruption');
    match();match();find('#cal-x').value='50';click('#cal-next-axis');
    find('#cal-y').value='49';window.dispatchEvent(new Event('blur'));
    assert(find('#cal-width') && !find('#cal-y') && find('#cal-message').textContent.includes('terhenti'),'Interrupted second axis retained readings');
    match();match();fit();
    assert(find('#axis-x svg').getBoundingClientRect().width===112 && find('#axis-y').hidden,'Wrong horizontal geometry');
    assert(!find('.cal-result'),'Scale exposed before verification');
    assert(!find('.ruler-e'),'Premature preview');
    find('#cal-x').value='50';click('#cal-next-axis');
    assert(find('#axis-y svg').getBoundingClientRect().height===112 && find('#axis-x').hidden,'Wrong vertical geometry');
    assert(document.activeElement===find('#cal-y'),'Vertical input not focused');
    click('#cal-prev-axis');assert(find('#cal-x').value==='50' && document.activeElement===find('#cal-x'),'Back lost horizontal reading');
    click('#cal-next-axis');find('#cal-y').value='50';click('#cal-verify');
    assert(find('.cal-result').textContent.includes('200 dan 200 piksel CSS') && find('.cal-result').textContent.includes('2 piksel CSS/mm'),'Missing scale evidence');
    assert(find('#cal-message').textContent.includes('sudah dicocokkan'),'Calibration did not complete');
    const rotate=find('#rotate-ruler');
    rotate.focus();
    for(const angle of [0,90,180,270]) {
      const preview=find('.ruler-e');
      assert(preview,'Verified scale did not render preview');
      const size=preview.getBoundingClientRect();
      assert(size.width===100 && size.height===100 && preview.style.transform==='rotate('+angle+'deg)','Calibration preview sizing or rotation wrong');
      assert(!find('[data-answer]') && !find('.demo-e'),'Ruler preview exposed trial controls');
      rotate.click();
    }
    assert(document.activeElement===rotate && find('#ruler-size').textContent.includes('100 × 100'),'Rotation lost focus or rendered size');
    find('#ruler-frame').style.width='90px';
    rotate.click();
    assert(!find('.ruler-e') && rotate.disabled,'Narrow preview silently scaled down');
    fit();
    click('[data-go="2"]');assert(!find('#next').disabled,'Valid calibration blocked demo');
    click('#next');click('[data-practice="kanan"]');click('#next');click('#ready');click('[data-answer="atas"]');
    // Exercise the same invalidation used by display signals.
    window.dispatchEvent(new Event('resize'));assert(find('[data-answer]'),'Unchanged viewport invalidated calibration');
    click('#cal-screen-change');screen(8);assert(find('#cal-retry')&&!find('[data-answer]'),'Manual invalidation did not stop trial');
    assert(!find('.cal-result'),'Stale scale remains visible');
    assert(!find('#ruler-frame'),'Stale ruler preview remains visible');
    click('#cal-retry');match();match();find('#cal-x').value='49,5';click('#cal-next-axis');find('#cal-y').value='50.5';click('#cal-verify');click('[data-go="2"]');
    assert(find('#next').disabled && [...document.querySelectorAll('.setup')].every(field=>!field.checked),'Display change retained confirmations');
    check('.setup');check('label.check:nth-of-type(2) .setup');
    click('#next');assert(find('#next').disabled,'Invalidation retained practice');click('[data-practice="kanan"]');click('#next');click('#ready');
    click('[data-answer="atas"]');
    click('[data-answer="atas"]');click('[data-answer="atas"]');check('#switch-eye');click('#next');
    click('[data-answer="atas"]');click('[data-answer="atas"]');click('[data-answer="atas"]');screen(5);
    assert(find('#quality-resets').textContent.includes('Tampilan atau kalibrasi berubah: 1 kali'),'Display reset missing from summary');
    assert(find('#calibration-evidence').textContent.includes('horizontal 49,5 mm; vertikal 50,5 mm'),'Report lost current ruler readings');
    assert(find('#calibration-evidence').textContent.includes('Selisih relatif: 0%'),'Missing scale comparison in report');
    assert(find('#preview-evidence').textContent.includes('100 × 100') && find('#stimulus-evidence').textContent.includes('120 piksel CSS'),'Report mixed ruler and demo dimensions');
    verifyTextExport(6);
    click('#restart');check('[value="no"]');check('#consent');click('#next');
    check('[name=mode][value=solo]');check('.setup');check('label.check:nth-of-type(2) .setup');click('#cal-open');
    match();match();find('#cal-x').value='0x32';click('#cal-next-axis');find('#cal-y').value='50';click('#cal-verify');
    assert(find('#cal-message').textContent.includes('angka desimal biasa'),'Non-decimal measurement has no actionable error');
    assert(find('#cal-message').textContent.includes('belum konsisten'),'Malformed measurement did not restart calibration');
    assert(!find('.cal-result') && !find('#cal-x') && !find('#cal-y'),'Failed attempt retained ruler data');
    click('#cal-reset');
    for(let i=0;i<2;i++){match();match();find('#cal-x').value='52';click('#cal-next-axis');find('#cal-y').value='50';click('#cal-verify');}
    assert(!find('#cal-match')&&find('#cal-message').textContent.includes('Tiga'),'Failure limit bypassed');
    click('#cal-skip');click('#cal-open');assert(!find('#cal-match'),'Reopening bypassed failure limit');click('#cal-skip');
    check('[name=mode][value=helper]');click('#cal-open');
    assert(!find('#cal-match') && find('#cal-message').textContent.includes('Tiga'),'Mode change bypassed failure limit');
    click('#cal-skip');check('[name=mode][value=solo]');check('.setup');check('label.check:nth-of-type(2) .setup');
    click('#distance-open');click('#distance-skip');assert(!find('#distance-cm'),'Skip left editor open');
    click('#next');click('[data-practice="kanan"]');click('#next');click('#ready');
    for(let i=0;i<3;i++)click('[data-answer="atas"]');screen(7);
    click('#correction-change');screen(2);assert(find('#correction').value==='unrecorded','Changed correction retained old condition');
    assert(document.activeElement===find('#correction'),'Correction control not focused');attempt(4);screen(2);
    find('#correction').value='contacts';find('#correction').dispatchEvent(new Event('change',{bubbles:true}));
    check('.setup');check('label.check:nth-of-type(2) .setup');click('#next');assert(find('#next').disabled,'Correction change retained practice');
    click('[data-practice="kanan"]');click('#next');click('#ready');
    click('[data-answer="atas"]');
    click('#position-change');screen(2);assert([...root.querySelectorAll('.setup')].every(e=>!e.checked),'Position change retained setup');
    attempt(4);screen(2);check('.setup');check('label.check:nth-of-type(2) .setup');click('#next');assert(find('#next').disabled,'Position change retained practice');
    click('#end-session');screen(5);
    assert(find('#quality-resets').textContent.includes('Kacamata / lensa kontak berubah: 1 kali'),'Correction reset missing');
    assert(find('#quality-resets').textContent.includes('Posisi atau catatan jarak berubah: 1 kali'),'Position reset missing');
    assert(root.querySelectorAll('.response-log li').length===0,'Discarded responses leaked into partial summary');
    assert(find('#calibration-evidence').textContent==='Pembacaan verifikasi penggaris tidak tersedia.','Skipped calibration leaked readings');
    verifyTextExport(0);
    click('#clear-session');screen(0);
    // Stop midway through the left eye: retain the three right responses and one left response.
    click('[data-go="1"]');check('[value="no"]');check('#consent');click('#next');
    check('[name=mode][value=solo]');check('.setup');check('label.check:nth-of-type(2) .setup');click('#next');
    click('[data-practice="kanan"]');click('#next');click('#ready');
    for(let i=0;i<3;i++)click('[data-answer="atas"]');
    check('#switch-eye');click('#next');click('[data-answer="kiri"]');click('#end-session');screen(5);fit();
    assert(find('#session-id').textContent!==firstSessionId,'Restart reused session ID');
    assert(find('#incomplete-session'),'Partial session warning missing');
    assert(!find('#quality-resets li'),'New session retained old quality resets');
    assert(find('#session-metadata').textContent.includes('Dihentikan'),'Partial report mislabeled as completed');
    assert(root.querySelectorAll('.response-log li').length===4,'Stop lost or invented responses');
    assert(find('#session-coverage').textContent.includes('4 dari 6') && find('#session-coverage').textContent.includes('mata kiri 2'),'Partial coverage lost unanswered trials');
    assert([...root.querySelectorAll('.eye-status')].map(e=>e.textContent).join(',')==='Lengkap,Sebagian','Wrong status per eye');
    assert(root.querySelectorAll('.trial-time').length===4,'Partial report contains wrong timing count');
    verifyTextExport(4);
    assert(!find('.session-line'),'Stopped session marked all steps complete');
    assert(!find('[data-answer]'),'Ended session still accepts answers');
    attempt(4);screen(5);
    click('[data-go="0"]');click('[data-go="5"]');screen(5);verifyTextExport(4);
    click('[data-go="0"]');click('[data-go="1"]');screen(1);
    assert(!find('#consent').checked&&!find('[name=condition]:checked'),'Home start retained session');
    click('[data-go="0"]');screen(0);assert(!find('[data-go="5"]'),'New session left old report accessible');
    click('[data-go="1"]');screen(1);
    check('[value="no"]');check('#consent');click('#next');check('[name=mode][value=helper]');
    check('.setup');check('label.check:nth-of-type(2) .setup');click('#next');click('#end-session');screen(5);
    assert(root.querySelectorAll('.response-log li').length===0,'Practice counted as a response');
    assert(find('#session-coverage').textContent.includes('0 dari 6') && !find('.trial-time'),'Practice retained response timing');
    assert(find('#incomplete-session'),'Stopped practice missing warning');
    verifyTextExport(0);
    click('[data-go="0"]');screen(0);assert(!find('#clear-session').hidden,'Home hid clear-session while retaining a report');
    click('#clear-session');screen(0);assert(!find('[data-go="5"]'),'Clearing from home left old report accessible');
    assert(window.__privacyAudit.calls.length===0,'Unexpected privacy API calls: '+window.__privacyAudit.calls.join(', '));
    const result = document.createElement('pre'); result.id='qa-result';
    result.textContent='PASS '+count+' assertions; guards, symptoms, retained inputs, both eyes, pause, focus, reset, overflow; privacy API guards PASS';
    document.body.append(result);
  } catch (error) {
    const result=document.createElement('pre'); result.id='qa-result';
    result.textContent='FAIL after '+count+' assertions: '+error.message;
    document.body.append(result);
  }
})();
