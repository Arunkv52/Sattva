import PolicyLayout, { PolicySection } from './PolicyLayout'

export default function Disclaimer() {
  return (
    <PolicyLayout
      title='Health & Wellness Disclaimer'
      description='Sattva Holistics offers holistic wellness classes, spiritual practices and educational experiences. Please read this disclaimer before participating in any class, workshop or related service.'
    >
      <PolicySection title='1. Educational and General Wellness Purpose'>
        <p>
          Our classes and materials are intended for general wellbeing,
          relaxation, reflection, spiritual exploration and personal
          development. Descriptions of energy, chakras, Reiki, crystals and
          other spiritual concepts refer to the beliefs and traditions
          associated with those practices, not established medical treatments.
        </p>
      </PolicySection>

      <PolicySection title='2. Not Medical Advice or Treatment'>
        <p>
          The information and practices offered by Sattva Holistics are not
          intended to diagnose, treat, cure or prevent any illness or medical
          condition, and must not be used as a replacement for qualified
          medical or mental health advice, diagnosis or treatment.
        </p>
        <p>
          Do not stop medication or delay seeking appropriate professional
          healthcare because of a class or information on our website.
          If you have urgent or serious symptoms, seek appropriate medical care.
        </p>
      </PolicySection>

      <PolicySection title='3. Personal Participation and Safety'>
        <p>
          If you have an existing health condition, injury, pregnancy or
          any concern about a practice, consult a qualified healthcare
          professional before taking part in activities that may affect your
          health. Participate within your individual comfort and stop any
          activity that causes pain, distress or discomfort.
        </p>
      </PolicySection>

      <PolicySection title='4. Individual Experiences and Results'>
        <p>
          Individual experiences vary. Sattva Holistics does not promise
          specific health, emotional, spiritual or physical outcomes. No class
          guarantees healing, recovery or improvement of a medical condition.
        </p>
      </PolicySection>

      <PolicySection title='5. Abundance and Manifestation Practices'>
        <p>
          Where a class explores abundance, intention-setting, money-related
          beliefs or manifestation, it is provided for spiritual exploration
          and personal reflection. It is not financial, investment or
          professional advice, and does not guarantee income, wealth,
          employment or any financial result.
        </p>
      </PolicySection>

      <PolicySection title='6. Your Rights'>
        <p>
          This disclaimer does not remove or restrict non-waivable consumer
          rights or the responsibilities imposed on Sattva Holistics by
          applicable law. For questions about class suitability or service
          descriptions, contact us before booking.
        </p>
      </PolicySection>
    </PolicyLayout>
  )
}
