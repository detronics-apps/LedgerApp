import { el, select } from './dom.js';
import { formatDate, formatPoints } from '../format.js';
import { FLAG_REASONS } from '../flags.js';

const icon = (path) => `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${path}"/></svg>`;
const TRASH_ICON = icon('M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 10v6M14 10v6');
const EDIT_ICON = icon('M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z');
const RELOG_ICON = icon('M17 1l4 4-4 4M3 11V9a4 4 0 0 1 4-4h14M7 23l-4-4 4-4M21 13v2a4 4 0 0 1-4 4H3');

function buildFlagForm(entry, colspan, onFlag) {
  const reasonSelect = select(FLAG_REASONS, FLAG_REASONS[0].value, () => {});
  const noteInput = el('input', { type: 'text', placeholder: 'Optional note - what makes you think so?' });
  const row = el('tr', { class: 'flag-form-row' });
  row.style.display = 'none';
  const cancelBtn = el('button', {
    type: 'button', class: 'btn', text: 'Cancel',
    on: { click: () => { row.style.display = 'none'; } },
  });
  const submitBtn = el('button', {
    type: 'button', class: 'btn btn-primary', text: 'Submit flag',
    on: {
      click: () => {
        submitBtn.disabled = true;
        onFlag(entry, { reason: reasonSelect.value, note: noteInput.value }).finally(() => { submitBtn.disabled = false; });
      },
    },
  });
  row.appendChild(el('td', { colspan: String(colspan) }, el('div', { class: 'field' }, [
    reasonSelect, noteInput, submitBtn, cancelBtn,
  ])));
  return row;
}

export function buildEntriesTable(entries, {
  showOwner = true, showPoints = true,
  onEdit = null, onDelete = null, onRelog = null, onFlag = null, currentUid = null, hasMyActiveFlag = () => false,
} = {}) {
  if (entries.length === 0) {
    return el('p', { class: 'muted', text: 'Nothing logged yet.' });
  }

  const headers = ['Date', 'Category', 'Task', 'Impact', 'Doc', 'Description', 'Find it at'];
  if (showPoints) headers.splice(5, 0, 'Points');
  if (showOwner) headers.splice(1, 0, 'Person');
  if (onEdit || onDelete || onRelog || onFlag) headers.push('');

  const rows = [];
  for (const entry of entries) {
    // Evidence can be a real link or just descriptive text ("ask Sam, she was
    // in the meeting"). Never build an anchor from an unvalidated href -
    // only something that actually looks like a http(s) link renders as a
    // clickable link; anything else renders as plain text, never as an <a>.
    const evidenceIsLink = /^https?:\/\//i.test(entry.evidenceUrl || '');
    const cells = [
      el('td', { class: 'nowrap', text: formatDate(entry.date) }),
      el('td', { text: entry.categoryName }),
      el('td', {}, [
        entry.isCustomTask ? (entry.customTaskName || 'Untitled') : entry.taskName,
        entry.isCustomTask ? el('span', { class: 'badge', text: 'Other' }) : null,
      ]),
      el('td', { text: String(entry.impact) }),
      el('td', { text: String(entry.proof) }),
      ...(showPoints ? [el('td', { class: 'value', text: formatPoints(entry.points) })] : []),
      el('td', { class: 'wrap', text: entry.description }),
      el('td', { class: 'wrap' }, !entry.evidenceUrl ? null
        : evidenceIsLink
          ? el('a', { href: entry.evidenceUrl, target: '_blank', rel: 'noopener', title: entry.evidenceUrl, text: 'View' })
          : el('span', { text: entry.evidenceUrl })),
    ];
    if (showOwner) {
      cells.splice(1, 0, el('td', { text: entry.displayName }));
    }

    // Whether an entry has been flagged is never shown here - not to other
    // employees, not to the entry's own owner. Only admins (Admin Dashboard)
    // and the person who raised a flag (their own "My Logs" panel) see it.
    const canFlagThis = onFlag && entry.uid !== currentUid && !hasMyActiveFlag(entry);
    const flagRow = canFlagThis ? buildFlagForm(entry, headers.length, onFlag) : null;

    if (onEdit || onDelete || onRelog || onFlag) {
      cells.push(el('td', {}, el('div', { class: 'entry-actions' }, [
        onRelog ? el('button', {
          type: 'button', class: 'btn btn-icon', 'aria-label': 'Relog this entry',
          title: 'Relog: start a new entry pre-filled from this one, dated today.',
          on: { click: () => onRelog(entry) },
        }, el('span', { 'aria-hidden': 'true', html: RELOG_ICON })) : null,
        onEdit ? el('button', {
          type: 'button', class: 'btn btn-icon', 'aria-label': 'Edit this entry', title: 'Edit this entry',
          on: { click: () => onEdit(entry) },
        }, el('span', { 'aria-hidden': 'true', html: EDIT_ICON })) : null,
        flagRow ? el('button', {
          type: 'button', class: 'btn btn-icon', 'aria-label': 'Flag this entry for a second look',
          title: 'Ask for a second look on this entry - not an accusation, just a check.',
          on: { click: () => { flagRow.style.display = flagRow.style.display === 'none' ? '' : 'none'; } },
        }, el('span', { 'aria-hidden': 'true', text: '⚑' })) : null,
        onDelete ? el('button', {
          type: 'button', class: 'btn btn-icon btn-danger', 'aria-label': 'Delete this entry', title: 'Delete this entry',
          on: { click: () => { if (confirm('Delete this entry? This cannot be undone.')) onDelete(entry); } },
        }, el('span', { 'aria-hidden': 'true', html: TRASH_ICON })) : null,
      ])));
    }
    // Labels are shown beside each value when the table turns into cards on a phone.
    cells.forEach((td, i) => td.setAttribute('data-label', headers[i]));
    rows.push(el('tr', {}, cells));
    if (flagRow) rows.push(flagRow);
  }

  return el('div', { class: 'table-scroll' }, el('table', { class: 'table entries' }, [
    el('thead', {}, el('tr', {}, headers.map((h) => el('th', { text: h })))),
    el('tbody', {}, rows),
  ]));
}
