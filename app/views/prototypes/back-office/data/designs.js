//
// Designs listed on the index page.
//
// Add one entry per design, with its page in app/views/prototypes/back-office/.
// Each entry needs:
//   type        - 'Screen' or 'Email'
//   title       - short name of the design
//   description - one sentence on what it is and when it is used
//   version     - bump it when the design changes, for example '1.1'
//   lastUpdated - date of the last change, as YYYY-MM-DD
//   project     - optional, the project folder the design belongs to, for
//                 example 'Back office 2.0 optimisation'. Designs with a project
//                 are also listed on that project's index page.
//   stage       - optional, 'Draft' for a draft redesign. Drafts are listed
//                 in their own table on the project index page.
//   section     - optional, drafts only: the navigation section the page
//                 belongs to, for example 'Claims'. If the project index
//                 sets siteMapSections, drafts are listed as a site map,
//                 grouped by section, in the order they appear here.
//   url         - path to the design page
//

module.exports = [
  {
    type: 'Screen',
    title: 'Claims',
    description: 'Claims list with search and filters. The Flags column, next to the SBI, shows if the claim is flagged and if its agreement (the customer) is flagged, and the Flag filter can show either.',
    version: '2.1',
    lastUpdated: '2026-12-15',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Claims',
    url: '/prototypes/back-office/authorisation-workflow/draft/claims'
  },
  {
    type: 'Screen',
    title: 'Claim details',
    description: 'Replaces tabs with sections and a contents list, shows status and a banner at the top, links to the agreement, and shows actions by status. Claim history shows the date and time of each event, who did it and the role they had at the time. Details this service can change have a Change link, and users can add notes. Shows a withdrawal request waiting for team lead approval, or rejected. A detail with a change waiting for approval shows its current and proposed values and a Pending approval tag, and team leads get a Review link next to it.',
    version: '1.6',
    lastUpdated: '2026-12-03',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Claims',
    url: '/prototypes/back-office/authorisation-workflow/draft/claim-details'
  },
  {
    type: 'Screen',
    title: 'Claim withdrawn',
    description: 'Replaces the separate claim withdrawn page with the claim details page in a withdrawn state, once a team lead approves the request: a banner says when, who requested and approved it, why, and that the farmer can no longer see the claim.',
    version: '1.1',
    lastUpdated: '2026-11-20',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Claims',
    url: '/prototypes/back-office/authorisation-workflow/draft/claim-withdrawn'
  },
  {
    type: 'Screen',
    title: 'Withdraw claim',
    description: 'Form a back office user fills in to request a claim withdrawal, sent to a team lead for approval. Based on the live fields: reason, how the issue was discovered and details, with added Other options. Shows the agreement holder, and asks who made contact when the customer contacted the RPA.',
    version: '3.0',
    lastUpdated: '2026-11-20',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Claims',
    url: '/prototypes/back-office/authorisation-workflow/draft/withdraw-claim'
  },
  {
    type: 'Screen',
    title: 'Check your changes',
    description: 'Check answers page for changing claim details. The user changes one or more details, then saves them at once, or sends them for team lead approval, as one entry in the claim history. Warns when the changes replace a request waiting for approval. Asks how the issue was discovered, and details on why the change is needed are required.',
    version: '1.2',
    lastUpdated: '2026-12-03',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Claims',
    url: '/prototypes/back-office/authorisation-workflow/draft/claim-edit/check'
  },
  {
    type: 'Screen',
    title: 'Update the follow-up test result',
    description: 'A single checkbox with the other result, so the user actively makes the change. Says when a team lead needs to approve it. Shows the current value, then asks for the new one, starting empty, as in Back office 1.0.',
    version: '2.0',
    lastUpdated: '2026-12-03',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Claims',
    url: '/prototypes/back-office/authorisation-workflow/draft/claim-edit/test-result'
  },
  {
    type: 'Screen',
    title: 'Update the date of visit',
    description: 'Date input for the new date of the vet’s visit. Says when a team lead needs to approve it. Shows the current value, then asks for the new one, starting empty, as in Back office 1.0.',
    version: '2.0',
    lastUpdated: '2026-12-03',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Claims',
    url: '/prototypes/back-office/authorisation-workflow/draft/claim-edit/date-of-visit'
  },
  {
    type: 'Screen',
    title: 'Update the date of sampling',
    description: 'Date input for the new date of sampling. Says when a team lead needs to approve it. Shows the current value, then asks for the new one, starting empty, as in Back office 1.0.',
    version: '2.0',
    lastUpdated: '2026-12-03',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Claims',
    url: '/prototypes/back-office/authorisation-workflow/draft/claim-edit/date-of-sampling'
  },
  {
    type: 'Screen',
    title: 'Update the herd CPH',
    description: 'Text input for the herd’s county parish holding number, which must be in the format 12/345/6789. Shows the current value, then asks for the new one, starting empty, as in Back office 1.0.',
    version: '2.0',
    lastUpdated: '2026-12-03',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Claims',
    url: '/prototypes/back-office/authorisation-workflow/draft/claim-edit/herd-cph'
  },
  {
    type: 'Screen',
    title: 'Update the vet’s name',
    description: 'Text input for the vet’s name. Used to share a page with the RCVS number. Shows the current value, then asks for the new one, starting empty, as in Back office 1.0.',
    version: '2.0',
    lastUpdated: '2026-12-03',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Claims',
    url: '/prototypes/back-office/authorisation-workflow/draft/claim-edit/vet-name'
  },
  {
    type: 'Screen',
    title: 'Update the vet’s RCVS number',
    description: 'Text input for the vet’s RCVS number. Shows the current value, then asks for the new one, starting empty, as in Back office 1.0.',
    version: '2.0',
    lastUpdated: '2026-12-03',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Claims',
    url: '/prototypes/back-office/authorisation-workflow/draft/claim-edit/vet-rcvs'
  },
  {
    type: 'Screen',
    title: 'Update the URN or test certificate',
    description: 'Text input for the unique lab reference number or test certificate reference. Shows the current value, then asks for the new one, starting empty, as in Back office 1.0.',
    version: '2.0',
    lastUpdated: '2026-12-03',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Claims',
    url: '/prototypes/back-office/authorisation-workflow/draft/claim-edit/urn'
  },
  {
    type: 'Screen',
    title: 'Add a note',
    description: 'Lets a back office user add a note to a claim. The note shows in the claim history with who added it and their role, and cannot be changed or deleted.',
    version: '1.0',
    lastUpdated: '2026-11-19',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Claims',
    url: '/prototypes/back-office/authorisation-workflow/draft/add-note'
  },
  {
    type: 'Screen',
    title: 'Agreements',
    description: 'Agreements list with search and filters. The Flags column shows if the agreement is flagged and how many of its claims are flagged, and the Flag filter can show either.',
    version: '2.1',
    lastUpdated: '2026-12-15',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Agreements',
    url: '/prototypes/back-office/authorisation-workflow/draft/agreements'
  },
  {
    type: 'Screen',
    title: 'Agreement details',
    description: 'Leads with the agreement number, lists the agreement’s claims, and shows flags on the agreement and its claims in a banner. Anyone can flag the agreement.',
    version: '1.1',
    lastUpdated: '2026-11-20',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Agreements',
    url: '/prototypes/back-office/authorisation-workflow/draft/agreement-details'
  },
  {
    type: 'Screen',
    title: 'Flags',
    description: 'Every flag on agreements and claims, with why, who flagged it and their role, and filters. Flags are created and removed on the agreement or claim, not here.',
    version: '2.3',
    lastUpdated: '2026-12-15',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Flags',
    url: '/prototypes/back-office/authorisation-workflow/draft/flags'
  },
  {
    type: 'Screen',
    title: 'Flag a claim or agreement',
    description: 'Opened from the claim or agreement. Asks why it is being flagged, from a short list of types, with an optional note, needed for Other.',
    version: '1.0',
    lastUpdated: '2026-11-20',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Flags',
    url: '/prototypes/back-office/authorisation-workflow/draft/flag'
  },
  {
    type: 'Screen',
    title: 'Remove a flag',
    description: 'The person who created a flag, or a team lead, removes it and says why. Others see who can remove it.',
    version: '1.0',
    lastUpdated: '2026-11-20',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Flags',
    url: '/prototypes/back-office/authorisation-workflow/draft/remove-flag'
  },
  {
    type: 'Screen',
    title: 'Change log',
    description: 'What has changed across claims and agreements, and what is waiting for approval: one row per change, with who made it and their role, and filters by record, type of change, agreement type, status and person.',
    version: '2.4',
    lastUpdated: '2026-12-15',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Change log',
    url: '/prototypes/back-office/authorisation-workflow/draft/change-log'
  },
  {
    type: 'Screen',
    title: 'Change log',
    description: 'Where team leads find changes and withdrawals to review: Agreement type, Type of change and Status filters (Pending changes first), then each request with its agreement, claim number and type, the change, its date, its own status and a View change link. Includes new agreements and claims made through Assisted Digital. As in the RPA’s design.',
    version: '1.1',
    lastUpdated: '2026-12-15',
    project: 'Back office 1.0 optimisation',
    url: '/prototypes/back-office/v1-optimisation/change-log'
  },
  {
    type: 'Screen',
    title: 'Review a change',
    description: 'Where a team lead approves or rejects a change or a claim withdrawal request waiting for approval, from the change log or the Review link on the claim. Rejecting needs notes, approving does not. The decision shows in the change log and the claim history.',
    version: '1.3',
    lastUpdated: '2026-12-03',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Change log',
    url: '/prototypes/back-office/authorisation-workflow/draft/review-change'
  },
  {
    type: 'Screen',
    title: 'Users',
    description: 'New page for team leads listing everyone in Defra and the RPA with access to the service, with their role, status, date added and when they were last active.',
    version: '1.1',
    lastUpdated: '2026-11-20',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Users',
    url: '/prototypes/back-office/authorisation-workflow/draft/users'
  },
  {
    type: 'Screen',
    title: 'User',
    description: 'New page for one internal user: their details and role history, so the role shown against a claim history event can be checked for that date.',
    version: '1.1',
    lastUpdated: '2026-11-20',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Users',
    url: '/prototypes/back-office/authorisation-workflow/draft/user'
  },
  {
    type: 'Email',
    title: 'Daily email to team leads',
    description: 'Sent each weekday morning when changes are waiting for approval: how many, how many in the last 24 hours, and links to the filtered change log.',
    version: '1.0',
    lastUpdated: '2026-11-20',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Emails',
    url: '/prototypes/back-office/authorisation-workflow/draft/emails/team-lead-daily'
  },
  {
    type: 'Email',
    title: 'Request rejected',
    description: 'Sent to the person who asked for a change or withdrawal when a team lead rejects it, with the team lead’s reason and what to do next.',
    version: '1.0',
    lastUpdated: '2026-11-20',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Emails',
    url: '/prototypes/back-office/authorisation-workflow/draft/emails/request-rejected'
  },
  {
    type: 'Email',
    title: 'Claim withdrawn (to the farmer)',
    description: 'Sent to the agreement holder when a withdrawal is approved, as the claim disappears from their account: which claim, when, why, and how to contact the RPA.',
    version: '1.0',
    lastUpdated: '2026-11-20',
    project: 'Back office 2.0 optimisation',
    stage: 'Draft',
    section: 'Emails',
    url: '/prototypes/back-office/authorisation-workflow/draft/emails/claim-withdrawn-farmer'
  },
  {
    type: 'Screen',
    title: 'Claim details',
    description: 'The claim details page as in the live service today: agreement details at the top, then the claim and its history in tabs. Change links open a page of their own, and changes waiting for approval show the current and proposed values. The history has the live Date, Time, Action and User columns, with each question in bold and its answer. Only Change links, for everyone: team leads find changes to review from the change log. Under the claim details, “Move claim to ‘in check’” and “Withdraw claim”. The header has Claims, Agreements, Flags and Change log.',
    version: '1.1',
    lastUpdated: '2026-12-08',
    project: 'Back office 1.0 optimisation',
    url: '/prototypes/back-office/v1-optimisation/claim-details'
  },
  {
    type: 'Screen',
    title: 'Change a claim detail',
    description: 'A page of its own for each detail in the backlog, laid out like the withdraw page: the claim number, the current value, the new value, how the issue was discovered and why. Every change goes to a team lead for approval. Its review page is “Change <detail> for claim <number>”, with “Approve or reject the change?” for a team lead who did not ask for it. A Review link adds an example change waiting for approval if there is none.',
    version: '2.0',
    lastUpdated: '2026-12-08',
    project: 'Back office 1.0 optimisation',
    url: '/prototypes/back-office/v1-optimisation/change/test-result',
    // Each change page and its review, listed under the description on
    // the project index (layouts/project-index.html)
    pages: [
      { title: 'Test result', links: [{ text: 'Change', url: '/prototypes/back-office/v1-optimisation/change/test-result' }, { text: 'Review', url: '/prototypes/back-office/v1-optimisation/review/example/test-result' }] },
      { title: 'URN or test certificate', links: [{ text: 'Change', url: '/prototypes/back-office/v1-optimisation/change/urn' }, { text: 'Review', url: '/prototypes/back-office/v1-optimisation/review/example/urn' }] },
      { title: 'Date of sampling', links: [{ text: 'Change', url: '/prototypes/back-office/v1-optimisation/change/date-of-sampling' }, { text: 'Review', url: '/prototypes/back-office/v1-optimisation/review/example/date-of-sampling' }] },
      { title: 'Date of visit', links: [{ text: 'Change', url: '/prototypes/back-office/v1-optimisation/change/date-of-visit' }, { text: 'Review', url: '/prototypes/back-office/v1-optimisation/review/example/date-of-visit' }] },
      { title: 'Herd CPH', links: [{ text: 'Change', url: '/prototypes/back-office/v1-optimisation/change/herd-cph' }, { text: 'Review', url: '/prototypes/back-office/v1-optimisation/review/example/herd-cph' }] },
      { title: 'Vet’s name', links: [{ text: 'Change', url: '/prototypes/back-office/v1-optimisation/change/vet-name' }, { text: 'Review', url: '/prototypes/back-office/v1-optimisation/review/example/vet-name' }] },
      { title: 'Vet’s RCVS number', links: [{ text: 'Change', url: '/prototypes/back-office/v1-optimisation/change/vet-rcvs' }, { text: 'Review', url: '/prototypes/back-office/v1-optimisation/review/example/vet-rcvs' }] }
    ]
  },
  {
    type: 'Screen',
    title: 'Withdraw a claim',
    description: 'From “Withdraw claim” on the claim: “Are you sure you want to withdraw this claim?”, the claim number, a warning and the reason, then Withdraw and Cancel. The withdrawal goes to a team lead for approval.',
    version: '1.0',
    lastUpdated: '2026-12-08',
    project: 'Back office 1.0 optimisation',
    url: '/prototypes/back-office/v1-optimisation/withdraw'
  },
  {
    type: 'Screen',
    title: 'Review a withdrawal',
    description: 'The live withdrawal review page: “Claim <number>”, the claim number, date of withdrawal and reason, then “Approve or reject the change?”. Approving makes the claim Withdrawn. Opens the latest withdrawal: send one from the claim first, or use View change in the change log.',
    version: '1.0',
    lastUpdated: '2026-12-08',
    project: 'Back office 1.0 optimisation',
    url: '/prototypes/back-office/v1-optimisation/review/withdrawal'
  },

  {
    type: 'Reference',
    title: 'Personas',
    description: 'Personas, the 2 types of back office user and what each can do, for design discussion.',
    version: '2.0',
    lastUpdated: '2026-11-20',
    project: 'Personas',
    url: '/prototypes/back-office/personas/'
  }
]
