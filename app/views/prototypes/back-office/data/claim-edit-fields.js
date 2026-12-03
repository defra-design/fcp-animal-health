//
// Claim details a back office user can change, for the draft claim pages in
// app/views/prototypes/back-office/authorisation-workflow/draft/.
//
// These are the claim fields in the backlog. Every other claim detail has
// no change link.
//
// Each field has:
//   id            - used in form field names and the session
//   label         - the row name on the claim, also used in the history
//   name          - the label as it reads mid-sentence, for example in
//                   hidden "Change" link text. Keeps acronyms in capitals.
//   value         - the value the farmer submitted
//   type          - 'text', 'date' (YYYY-MM-DD) or 'radios'
//   options       - radios only: the choices
//   page          - the edit page in draft/claim-edit/. Fields that are
//                   changed together share a page.
//   needsApproval - true if a case officer's change needs team lead
//                   approval. Team leads change these straight away (see
//                   who-can-change-what). Illustrative: to confirm with the
//                   BA. A batch of changes needs approval if any change in
//                   it does.
//   hint          - optional hint for the new value on the change page
//   format        - optional pattern the new value must match, with
//                   formatError the message when it does not
//
// Each field has its own change page, draft/claim-edit/<page>, rendered by
// draft/claim-edit/change.html (aligned with Back office 1.0 on 3 December
// 2026). The vet's name and RCVS number used to share a page.
//
// To confirm with the BA:
// - Herd CPH: the herd may be on other claims. Does a change apply to this
//   claim only, or to the herd?
// - Test result: the options depend on the species and claim type. This
//   claim is a beef cattle follow-up, so they are Positive and Negative.
//   Sheep and pig claims have different tests.
// - Date of sampling: often confused with the date of visit. Can it be
//   after the date of visit?
//

module.exports = [
  { id: 'dateOfVisit', label: 'Date of visit', name: 'date of visit', value: '2025-12-10', type: 'date', page: 'date-of-visit', needsApproval: true },
  { id: 'herdCph', label: 'Herd CPH', name: 'herd CPH', value: '12/254/1212', type: 'text', page: 'herd-cph', needsApproval: false, hint: 'County parish holding number, for example 12/345/6789', format: /^\d{2}\/\d{3}\/\d{4}$/, formatError: 'Enter the herd CPH in the correct format, like 12/345/6789' },
  { id: 'vetName', label: 'Vet’s name', name: 'vet’s name', value: 'Jo', type: 'text', page: 'vet-name', needsApproval: false },
  { id: 'vetRcvs', label: 'Vet’s RCVS number', name: 'vet’s RCVS number', value: '4224422', type: 'text', page: 'vet-rcvs', needsApproval: false },
  { id: 'dateOfSampling', label: 'Date of sampling', name: 'date of sampling', value: '2025-12-10', type: 'date', page: 'date-of-sampling', needsApproval: true },
  { id: 'urn', label: 'URN or test certificate', name: 'URN or test certificate', value: 'VET9914224', type: 'text', page: 'urn', needsApproval: false },
  { id: 'testResult', label: 'Follow-up test result', name: 'follow-up test result', value: 'Positive', type: 'radios', options: ['Positive', 'Negative'], page: 'test-result', needsApproval: true }
]
