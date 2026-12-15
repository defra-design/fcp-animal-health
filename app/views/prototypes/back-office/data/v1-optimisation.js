//
// Back office 1.0 optimisation: the claim on the claim details page
// =================================================================
//
// Copied from the live service's QA site (26 November 2026), so the page
// matches what back office users see today. The people and email
// addresses are QA test data. The signed-in user is the case officer
// persona (Sanjay Mehta), not the QA tester.
//
// Available on every page in app/views/prototypes/back-office/v1-optimisation/
// as v1Claim (see routes.js).
//
// Dates are YYYY-MM-DD. Pages show them as the live service does, for
// example 09/09/2026, with the liveDate filter.
//
// Claim fields have:
//   id     - short name, for links and, later, for changes to the field
//   label  - the key on the page, as in the live service
//   value  - text, a YYYY-MM-DD date (type 'date'), a list of items
//            (type 'list'), a status (type 'status') or one of a list of
//            options (type 'radios', with options)
//   change - true if the live service shows a Change link. Fields with a
//            page also have one in the prototype, even if the live
//            service does not (the test result)
//   page   - fields that can be changed in the prototype: the address of
//            their update page, v1-optimisation/change/<page>
//   name   - the label as it reads mid-sentence, for example in "Update
//            date of visit". Keeps acronyms in capitals.
//   hint   - optional hint for the new value on the update page
//   format - optional pattern the new value must match, with formatError
//            the message when it does not (the herd CPH)
//   example - for fields with a page: an example change (to, discovered,
//            note), for the review links on the project index
//            (v1-optimisation/review/example/<page> in routes.js)
//
//   value is what the farmer submitted. The claim shows it with any
//   approved requests applied.
//
// History events have date, time (24-hour HH:MM:SS), action, user and
// note, as in the live service's History tab. These are events that are
// not change requests. routes.js adds a row for each request and each
// team lead decision.
//
// Requests are changes to the claim that back office users asked for, for
// a team lead to approve. A withdrawal of the whole claim is a request
// with type 'withdrawal' and a reason, and no fieldId, from, to or note. discovered says how the issue was discovered:
// 'customer' (customer contacted the RPA) or 'evidence' (evidence did not
// match the customer's data), as in routes.js changeDiscovered. They use the 2.0 personas (data/personas.js):
// case officers Helen Marsh and Leila Haddad, and team lead Mei Chen. Each
// has id, fieldId, from, to, by (persona key), date, time, note and status
// ('pending', 'approved', 'rejected' or 'superseded'). Decided ones have
// decision: by, date, time and note. The prototype copies them into the
// session the first time anything changes (see routes.js).
//

module.exports = {
  number: 'REPI-H224-5SUN',
  // In check, as on the QA site (Steve, 8 December 2026). It was briefly
  // On hold, to show "Move claim to ‘in check’" from the RPA's design.
  status: 'In check',
  flagged: true,
  businessName: 'R HAZELL',

  agreement: {
    number: 'IAHW-QVK6-8TDM',
    date: '2026-09-09',
    holder: 'Leah Verran',
    holderEmail: 'leahverrang@narrevhaelo.com.test',
    sbi: '200801537',
    address: '1 HEIGHTS BARN, LONG LANE, LITTLE WALDEN, DROITWICH, GL13 9EU, United Kingdom',
    businessEmail: 'rhazellc@llezahrf.com.test',
    herds: [
      { type: 'Beef cattle', count: 0 },
      { type: 'Dairy cattle', count: 0 },
      { type: 'Sheep', count: 0 },
      { type: 'Pigs', count: 1 }
    ]
  },

  fields: [
    { id: 'status', label: 'Status', type: 'status', value: 'In check' },
    { id: 'claimDate', label: 'Claim date', type: 'date', value: '2026-10-14' },
    { id: 'businessName', label: 'Business name', value: 'R HAZELL' },
    { id: 'livestock', label: 'Livestock', value: 'Pigs' },
    { id: 'typeOfVisit', label: 'Type of visit', value: 'Animal health and welfare review' },
    { id: 'dateOfVisit', label: 'Date of visit', type: 'date', value: '2026-11-25', change: true, page: 'date-of-visit', name: 'date of visit', example: { to: '2026-10-14', discovered: 'evidence', note: 'The date of visit is after the claim date. The vet summary says 14 October.' } },
    { id: 'herdName', label: 'Herd name', value: 'Shah Show and Tell' },
    { id: 'herdCph', label: 'Herd CPH', value: '12/345/2345', page: 'herd-cph', name: 'herd CPH', hint: 'For example, 12/345/6789', format: /^\d{2}\/\d{3}\/\d{4}$/, formatError: 'Enter the herd CPH in the correct format, like 12/345/6789', example: { to: '12/345/2354', discovered: 'customer', note: 'The customer called to say the last 2 digits of the CPH were the wrong way round.' } },
    { id: 'onlyHerd', label: 'Is this the only herd on this SBI?', value: 'Yes' },
    { id: 'herdReasons', label: 'Reasons the herd is separate', type: 'list', value: ['This is the only herd'] },
    { id: 'dateOfSampling', label: 'Date of sampling', type: 'date', value: '2026-10-14', page: 'date-of-sampling', name: 'date of sampling', example: { to: '2026-10-13', discovered: 'evidence', note: 'The lab report gives 13 October as the date the samples were taken.' } },
    { id: 'pigs51OrMore', label: '51 or more pigs', value: 'Yes' },
    { id: 'bloodSamples', label: 'Number of blood samples taken', value: '30' },
    { id: 'vetName', label: 'Vet’s name', value: 'Amelia', change: true, page: 'vet-name', name: 'vet’s name', example: { to: 'Amelia Jones', discovered: 'evidence', note: 'The vet summary gives her full name, Amelia Jones.' } },
    { id: 'vetRcvs', label: 'Vet’s RCVS number', value: '123465X', change: true, page: 'vet-rcvs', name: 'vet’s RCVS number', example: { to: '1234567', discovered: 'customer', note: 'The vet’s practice emailed with the correct RCVS number.' } },
    { id: 'animalsTested', label: 'Number of animals tested', value: '50' },
    { id: 'urn', label: 'URN or test certificate', value: 'URN8914224', page: 'urn', name: 'URN or test certificate', example: { to: 'URN8914242', discovered: 'evidence', note: 'The URN on the lab report ends 242, not 224.' } },
    { id: 'testResult', label: 'Test result', type: 'radios', options: ['Positive', 'Negative'], value: 'Positive', page: 'test-result', name: 'test result', example: { to: 'Negative', discovered: 'evidence', note: 'The lab corrected the result. The amended lab report says negative.' } }
  ],

  history: [
    { date: '2026-10-14', time: '15:24:06', action: 'Moved to ‘In Check’', user: 'admin', note: '' }
  ],

  requests: [
    {
      id: 'request-1',
      fieldId: 'vetRcvs',
      from: '123465X',
      to: '123456X',
      by: 'helenMarsh',
      date: '2026-10-20',
      time: '10:12:31',
      discovered: 'customer',
      note: 'The vet’s practice emailed to say the RCVS number was mistyped on the claim.',
      status: 'approved',
      decision: { by: 'teamLead', date: '2026-10-20', time: '14:03:11', note: '' }
    },
    {
      id: 'request-2',
      fieldId: 'vetName',
      from: 'Amelia',
      to: 'Amelia Jones',
      by: 'leilaHaddad',
      date: '2026-10-28',
      time: '11:30:05',
      discovered: 'evidence',
      note: 'Adding the vet’s surname.',
      status: 'rejected',
      decision: { by: 'teamLead', date: '2026-10-28', time: '16:45:40', note: '' }
    },
    {
      id: 'request-3',
      fieldId: 'dateOfVisit',
      from: '2026-11-25',
      to: '2026-10-14',
      by: 'helenMarsh',
      date: '2026-11-24',
      time: '09:41:52',
      discovered: 'evidence',
      note: 'The date of visit is after the claim date. The vet summary says 14 October.',
      status: 'pending'
    }
  ],

  // Other rows on the change log, from the RPA's change log design
  // (15 December 2026): an agreement and a claim made through Assisted
  // Digital, waiting for a team lead. They are for other customers, not the
  // example claim, so they only show on the change log. type is
  // 'newAgreement' or 'newClaim'. A new agreement has no claim. Their
  // View change links go nowhere, as the review page for them is not built.
  otherChanges: [
    {
      id: 'ad-agreement-1',
      type: 'newAgreement',
      agreement: 'IAHW-Q3LD-8XFR',
      date: '2026-12-11',
      time: '10:18:42',
      status: 'pending'
    },
    {
      id: 'ad-claim-1',
      type: 'newClaim',
      agreement: 'IAHW-P6VN-4HCE',
      claim: 'REBC-K2TX-9MWD',
      claimType: 'Review',
      date: '2026-12-12',
      time: '14:05:19',
      status: 'pending'
    }
  ]
}
