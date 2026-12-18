const form = document.querySelector('#rfq');
const product = form.elements.Product;
const fields = {
  tools: ['Tool type and model', 'Abrasive size', 'Mounting or power requirements'],
  'coated-belts': ['Belt width × loop length', 'Abrasive, backing and grade', 'Joint and wet or dry operation'],
  'flap-discs': ['Disc diameter and bore', 'Disc type, abrasive and grade', 'Backing and machine model'],
  belts: ['Belt width × length', 'Grade or current reference'],
  drums: ['Diameter × width × bore', 'Machine and keyway'],
  discs: ['Diameter and hole pattern', 'Grit and attachment'],
  diamond: ['Workpiece material', 'Abrasive format and dimensions', 'Machine', 'Target finish or Ra'],
  rollers: ['Working length × diameter × bore', 'Machine and end fittings'],
  'pcb-rollers': [
    'Brushing or grinding step',
    'Machine model and end fittings',
    'Current roller part number',
    'Working length × outer diameter × bore',
    'Acceptance target (Ra, copper removal or flatness)',
  ],
  quick: ['Disc diameter', 'Attachment and grade'],
};
const drafts = new Map();
let current = '';
function updateFields() {
  const extra = document.querySelector('#extra');
  drafts.set(current, new Map(Array.from(extra.querySelectorAll('input'), input => [input.name, input.value])));
  current = product.value;
  extra.replaceChildren(...(fields[current] || []).map(name => {
    const label = document.createElement('label');
    label.textContent = name + ' (optional)';
    const input = document.createElement('input');
    input.name = name;
    input.value = drafts.get(current)?.get(name) || '';
    label.append(input);
    return label;
  }));
}
const requestedProduct = new URLSearchParams(window.location.search).get('product');
if (Array.from(product.options).some(option => option.value === requestedProduct)) {
  product.value = requestedProduct;
  updateFields();
}
product.addEventListener('change', updateFields);
document.querySelectorAll('[data-product]').forEach(link => {
  link.addEventListener('click', () => {
    product.value = link.dataset.product;
    updateFields();
  });
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(form);
  data.set('Product', product.selectedOptions[0].textContent);
  const body = [...data].filter(([, value]) => value.trim()).map(([name, value]) => name + ': ' + value).join('\n');
  const status = document.querySelector('#outputs');
  if (event.submitter?.value !== 'download') {
    const salesAddress = document.querySelector('#sales-email').href;
    const subject = encodeURIComponent('Zoran Abrasives inquiry');
    const message = encodeURIComponent(body.replace(/\r?\n/g, '\r\n'));
    status.textContent = 'Review and send the draft in your email app. You can also download the inquiry.';
    window.location.href = salesAddress + '?subject=' + subject + '&body=' + message;
    return;
  }
  const url = URL.createObjectURL(new Blob([body], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'zoran-abrasives-inquiry.txt';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  status.textContent = 'Inquiry downloaded. Attach the file to your email to Abrasives Export Sales.';
});
