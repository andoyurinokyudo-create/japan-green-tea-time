import { Layout, PageHead } from '../../../components/Site';

export default function PilotPrivacyPage() {
  return <Layout><main className="member-page pilot-page">
    <PageHead eyebrow="Founding Students pilot" title="Pilot privacy information." description="A plain-language explanation of the information requested in the pilot application." />
    <section className="member-panel pilot-privacy">
      <h2>Information we ask for</h2><p>We ask for your name, email address, current Japanese level and a short explanation of your interest. This helps JGT review applications, select invitation waves and prepare an appropriate learning experience.</p>
      <h2>How it will be used</h2><p>Application information will be used to assess and administer the Founding Students pilot, contact applicants about selection and invitations, and improve the pilot. Optional JGT news updates are separate and are not required to apply.</p>
      <h2>Access and retention</h2><p>Application information should be accessible only to authorised JGT administrators. Unsuccessful applications should be deleted within 90 days after the pilot recruitment period closes unless a longer retention period is legally required or the applicant separately opts in to future updates. Selected participants will receive a separate account and learning-data notice before account creation.</p>
      <h2>Your choices</h2><p>You may ask JGT to correct or delete your application information, withdraw optional marketing consent, or ask a question about its use. A direct privacy contact address and the legal identity of the data controller must be published here before applications are opened to the public.</p>
      <div className="notice"><strong>Launch requirement:</strong> This is a working privacy-information draft, not final legal advice. JGT must insert its correct legal entity/controller name, privacy contact email, applicable jurisdictional details and final retention policy before collecting real applications.</div>
      <h2>No payment information</h2><p>The pilot application does not request payment card or bank details. There is no automatic charge at the end of the complimentary period.</p>
    </section>
  </main></Layout>;
}
