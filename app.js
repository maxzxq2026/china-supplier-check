(() => {
  const form = document.getElementById('supplier-form');
  const report = document.getElementById('report');
  const nav = document.getElementById('primary-nav');
  const menuButton = document.querySelector('.menu-toggle');
  document.getElementById('year').textContent = new Date().getFullYear();

  menuButton.addEventListener('click', () => {
    const open = menuButton.getAttribute('aria-expanded') !== 'true';
    menuButton.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('open', open);
  });
  nav.addEventListener('click', event => {
    if (event.target.closest('a')) {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });

  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const items = {
    registration: [
      ['Business license name matches the seller', 'Compare the Chinese legal entity name (公司名称) on the current business license with the entity named on the pro forma invoice, contract and payment account. Good: the same legal entity appears throughout. Red flag: only a shop name or an unrelated company is provided.'],
      ['Registration status is current', 'Ask for a clear, current business license and independently check the company name and registration number in the official National Enterprise Credit Information Publicity System. Good: status is active (存续/在业) and details agree. Red flag: cancelled, revoked, abnormal-operation listing, or refusal to provide verifiable details.'],
      ['Years in business fit the supplier’s claims', 'Compare the establishment date on the license with claims such as “20 years of manufacturing.” Good: the timeline is explained and supported by evidence. Red flag: a recently formed entity claims a long operating history without naming the predecessor business.'],
      ['Registered capital is plausible for the stated business', 'Record the registered capital shown on the license and ask how the company handles production and export at your order scale. Good: the supplier explains its role and capacity clearly. Red flag: very large claims with no supporting operation or a thin, unclear company profile. Registered capital alone does not prove cash or factory ownership.'],
      ['Business scope is consistent with your product', 'Review the Chinese business scope (经营范围) and ask the supplier to explain any mismatch. Good: product and trading/manufacturing activities make sense for the entity. Red flag: the named company has no clear connection to the goods and cannot explain why.'],
      ['Registered address and operating site are consistent', 'Compare the license address with the shop, invoice and stated factory or office. Good: differences between registered office, showroom and production site are explained. Red flag: unexplained locations, copied address details, or no credible operating evidence.']
    ],
    capability: [
      ['Production photos and video show this supplier’s operation', 'Ask for a short live video walkthrough or a dated clip showing the product, equipment and a detail you choose. Good: the supplier can show relevant processes consistently. Red flag: only polished stock images, reused catalog shots or refusal to show any live evidence.'],
      ['MOQ flexibility matches the supplier’s actual role', 'Ask how MOQ changes for a stock item, custom packaging, color or tooling. Good: the reason for each MOQ is specific. Red flag: answers change, or the MOQ is far below plausible production quantities while custom work is promised.'],
      ['Product range is credible for one operation', 'Check whether the range shares materials, processes or an established sourcing network. Good: the seller explains how each category is made or sourced. Red flag: unrelated products across many industries with identical generic claims.'],
      ['Export history fits your destination and product', 'Ask which markets they ship to and what export documents or packaging they typically provide for this product. Good: concrete, relevant examples (with customer details redacted if needed). Red flag: confident claims but no process knowledge or examples.'],
      ['Technical questions reach someone who knows the product', 'Ask a specific question about material grade, tolerance, testing, finish or customization. Good: precise answers, limits and follow-up evidence. Red flag: vague replies, repeated sales scripts or contradictory specifications.'],
      ['The supplier explains who will make and ship the goods', 'Ask whether they are the factory, a trading company, or coordinating a named subcontractor. Good: the role is disclosed and the contracting entity remains clear. Red flag: evasive answers or last-minute changes to the seller or payee.']
    ],
    beforePay: [
      ['Place a sample or small pilot order first', 'Approve a production-representative sample against written specifications. For a custom or high-value product, avoid committing the full order based only on catalog photos.'],
      ['Get a written pro forma invoice with the company chop', 'Make sure the legal entity, product specs, quantity, unit price, tooling, packaging, delivery date and bank beneficiary are explicit. Verify any account change using a separate trusted contact channel.'],
      ['Stage payment against clear milestones', 'Agree deposit and balance terms in writing. Consider a protected platform payment where available, and release the balance only against agreed evidence or inspection. Avoid paying an unrelated individual.'],
      ['Agree an inspection plan before production', 'Specify who checks quantity, workmanship, packaging and labeling, when checks occur, and what happens if goods fail. Book third-party inspection independently if the order warrants it.'],
      ['Clarify shipping terms, costs and responsibility', 'Name the Incoterm and version (for example, FOB Shanghai, Incoterms® 2020), named place/port, freight, insurance, customs duties and who books each leg. “Free shipping” alone is not a complete shipping agreement.'],
      ['Keep the complete order trail', 'Save the listing, messages, approved sample, specifications, invoice, payment receipt and inspection record. Make sure the contracting company and beneficiary stay consistent.']
    ],
    redflags: [
      ['Price is far below comparable quotes', 'A large unexplained gap can signal a bait quote, substituted materials, missing costs or fraud. Ask for a line-by-line explanation and compare like-for-like specs.'],
      ['Pressure to pay immediately', 'Urgency, “last chance” discounts or threats to cancel before basic verification are reasons to pause and confirm independently.'],
      ['Payment requested to a personal or third-party account', 'The beneficiary does not match the contracted supplier. Stop and verify the reason and legal relationship; do not rely on a chat message or newly supplied account details.'],
      ['Supplier refuses a live video call or basic evidence', 'A refusal to show the product, facility context or a named representative leaves important claims unverified. A call alone still does not prove legitimacy.'],
      ['Company was recently registered despite a long track record claim', 'A new legal entity may be legitimate, but the supplier should explain the history and relationship to the claimed prior business.'],
      ['Shop, license, invoice and bank account names do not match', 'Ask for the documented relationship between every entity. Unexplained differences or last-minute substitutions are a serious payment risk.'],
      ['The quote, specifications or promised delivery keep changing', 'Frequent changes can expose a weak process or a plan to substitute goods. Freeze the exact spec, price and schedule in the invoice before paying.'],
      ['Supplier avoids written terms or asks to move payment off-platform', 'Keep order-critical details in a traceable written channel and understand what buyer protections you may lose before changing payment route.']
    ]
  };

  const checkCard = (section, index, item, prefix) => {
    const id = `${prefix}-${index}`;
    return `<li class="check-card"><input type="checkbox" id="${id}" data-section="${section}" data-index="${index}"><label for="${id}">${escapeHTML(item[0])}</label><p>${escapeHTML(item[1])}</p></li>`;
  };
  const checklist = (title, intro, key, section, prefix) => `<section class="report-block"><h3>${title}</h3><p class="block-intro">${intro}</p><ul class="checklist">${items[key].map((item, i) => checkCard(section, i, item, prefix)).join('')}</ul></section>`;
  const detect = value => {
    try {
      const url = new URL(/^https?:\/\//i.test(value) ? value : `https://${value}`);
      const host = url.hostname.toLowerCase().replace(/^www\./, '');
      if (host === '1688.com' || host.endsWith('.1688.com')) return {type:'1688 supplier link', value};
      if (host === 'alibaba.com' || host.endsWith('.alibaba.com')) return {type:'Alibaba supplier link', value};
      if (/\.[a-z]{2,}$/i.test(host) && (value.includes('/') || value.includes('.'))) return {type:'Other supplier link', value};
    } catch (_) {}
    return {type:'Company name', value};
  };
  const esc = escapeHTML;

  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const supplier = String(data.get('supplier')).trim();
    const product = String(data.get('product')).trim();
    const quantity = String(data.get('quantity')).trim();
    const quote = String(data.get('quote')).trim();
    const detected = detect(supplier);
    report.innerHTML = `
      <div class="report-head"><div><p class="eyebrow">YOUR PERSONALIZED SELF-CHECK</p><h2 id="report-title">Basic Risk Checklist Report</h2></div><div class="report-actions"><button class="button button-outline" type="button" id="copy-report">Copy report as text</button><button class="button button-outline" type="button" id="print-report">Print / Save as PDF</button></div></div>
      <div class="input-summary"><h3>Input summary</h3><div class="summary-grid"><p><b>Supplier:</b> ${esc(detected.value)}</p><p><b>Detected as:</b> ${esc(detected.type)}</p><p><b>Product:</b> ${product ? esc(product) : 'Not provided'}</p><p><b>Planned quantity:</b> ${quantity ? esc(quantity) : 'Not provided'}</p><p><b>Quoted price / MOQ:</b> ${quote ? esc(quote) : 'Not provided'}</p></div></div>
      <p class="report-disclaimer"><b>Important:</b> This free tool does not query live Chinese enterprise-credit data, verify documents, contact the supplier or confirm any claim. It is a self-check checklist only. Verify evidence independently before making a payment decision.</p>
      ${checklist('Registration and identity checks', 'Tick an item only after you have reviewed supporting evidence. A supplier statement alone is not independent verification.', 'registration', 'done', 'reg')}
      ${checklist('Factory or trading company? Ask these questions', 'A trading company can be a capable supplier. The goal is to understand who is responsible for quality, production and delivery.', 'capability', 'done', 'cap')}
      ${checklist('Warning signs to record', 'Tick any signal you have observed. One signal may have an innocent explanation; several together call for a pause and more evidence.', 'redflags', 'flag', 'flag')}
      ${checklist('Before-you-pay checklist', 'Complete and document the safeguards that fit your order before sending a deposit or balance.', 'beforePay', 'done', 'pay')}
      <section class="score-panel" aria-live="polite"><div class="score-top"><h3>Your self-score</h3><span class="risk-pill" id="risk-pill">Medium</span></div><p id="risk-explanation">Complete checks and mark any warning signs to see a more useful risk indication.</p><div class="score-meter" role="meter" aria-label="Self-assessed risk indication" aria-valuemin="0" aria-valuemax="100" aria-valuenow="45"><span id="score-bar"></span></div><p class="report-fineprint">This is a prompt for your own review, not a prediction, credit score, due-diligence result or guarantee. It cannot establish whether a supplier is safe.</p></section>`;
    report.hidden = false;
    const updateScore = () => {
      const complete = report.querySelectorAll('input[data-section="done"]:checked').length;
      const flags = report.querySelectorAll('input[data-section="flag"]:checked').length;
      const total = report.querySelectorAll('input[data-section="done"]').length;
      let level, explanation, percentage, cls;
      if (flags >= 3 || flags >= 1 && complete < 3) {
        level='High'; cls='high'; percentage=85;
        explanation=`You marked ${flags} warning sign${flags === 1 ? '' : 's'} and completed ${complete} of ${total} safeguards. Pause payment, resolve the warning signs and independently verify the contracting entity and beneficiary.`;
      } else if (flags > 0 || complete < 7) {
        level='Medium'; cls='medium'; percentage=55;
        explanation=`You marked ${flags} warning sign${flags === 1 ? '' : 's'} and completed ${complete} of ${total} checks. Evidence is still incomplete; follow up on open items before deciding whether to proceed.`;
      } else {
        level='Low'; cls=''; percentage=25;
        explanation=`You marked ${complete} of ${total} checks complete and no warning signs. This means your checklist looks more complete, not that the supplier or order is verified or risk-free.`;
      }
      const pill = document.getElementById('risk-pill');
      pill.textContent = `${level} indicated risk`; pill.className = `risk-pill ${cls}`;
      document.getElementById('risk-explanation').textContent = explanation;
      document.getElementById('score-bar').style.width = `${percentage}%`;
      document.querySelector('.score-meter').setAttribute('aria-valuenow', String(percentage));
    };
    report.querySelectorAll('input[type="checkbox"]').forEach(input => input.addEventListener('change', updateScore));
    updateScore();
    document.getElementById('copy-report').addEventListener('click', async event => {
      const button = event.currentTarget;
      const text = report.innerText.replace(/\n{3,}/g, '\n\n').trim();
      try {
        await navigator.clipboard.writeText(text);
        button.textContent = 'Copied';
        setTimeout(() => { button.textContent = 'Copy report as text'; }, 1800);
      } catch (_) {
        const area = document.createElement('textarea'); area.value = text; area.style.position='fixed'; area.style.opacity='0';
        document.body.append(area); area.select();
        const copied = document.execCommand('copy'); area.remove();
        button.textContent = copied ? 'Copied' : 'Select and copy manually';
        setTimeout(() => { button.textContent = 'Copy report as text'; }, 2200);
      }
    });
    document.getElementById('print-report').addEventListener('click', () => window.print());
    report.scrollIntoView({behavior:'smooth', block:'start'});
  });
})();
