/**
 * Legal copy, kept as structured data so the pages are pure renderers.
 * Block types: 'p' (paragraph), 'ul' (bullet list), 'contact' (pulls live
 * details from HOUSE so there is one place to update them).
 */

export const LEGAL_ENTITY = 'Onrolling Media Production'
export const LAST_UPDATED = '24 August 2026'

export const PRIVACY_POLICY = {
  slug: '/privacy',
  title: 'Privacy Policy',
  updated: LAST_UPDATED,
  intro: [
    'At Onrolling Media Production, we respect your privacy and are committed to protecting the personal information you share with us.',
    'This Privacy Policy explains what information we collect, how we use it, and how we protect it when you interact with our website, advertisements, enquiry forms and services.',
  ],
  sections: [
    {
      heading: '1. Information We Collect',
      blocks: [
        { type: 'p', text: 'When you submit an enquiry, we may collect information such as:' },
        {
          type: 'ul',
          items: [
            'Name',
            'Phone number',
            'Email address',
            'Company/brand name',
            'Business requirements',
            'Information about your project or video requirements',
          ],
        },
        {
          type: 'p',
          text: 'We may also collect basic technical information when you visit our website, such as IP address, browser type, device information and website interaction data, where applicable.',
        },
      ],
    },
    {
      heading: '2. How We Use Your Information',
      blocks: [
        { type: 'p', text: 'We use the information you provide to:' },
        {
          type: 'ul',
          items: [
            'Respond to your enquiries',
            'Understand your video production requirements',
            'Contact you regarding our services',
            'Prepare proposals or quotations',
            'Improve our services and website',
            'Follow up regarding your enquiry',
          ],
        },
      ],
    },
    {
      heading: '3. Information Submitted Through Forms',
      blocks: [
        {
          type: 'p',
          text: 'If you submit your information through an enquiry form, including a Google Form, the information you provide may be stored and processed using the services used by us to manage enquiries.',
        },
      ],
    },
    {
      heading: '4. Advertising & Analytics',
      blocks: [
        {
          type: 'p',
          text: 'We may use advertising and analytics technologies, including services provided by Meta and other third-party platforms, to understand website activity, measure advertising performance and improve our marketing.',
        },
      ],
    },
    {
      heading: '5. Sharing of Information',
      blocks: [
        { type: 'p', text: 'We do not sell your personal information.' },
        {
          type: 'p',
          text: 'We may share information with service providers who help us operate our business, manage enquiries, communicate with customers, or provide website and advertising services, where necessary.',
        },
      ],
    },
    {
      heading: '6. Data Security',
      blocks: [
        {
          type: 'p',
          text: 'We take reasonable measures to protect the personal information provided to us from unauthorized access, misuse or disclosure.',
        },
        {
          type: 'p',
          text: 'However, no method of transmission or electronic storage is completely secure.',
        },
      ],
    },
    {
      heading: '7. Data Retention',
      blocks: [
        {
          type: 'p',
          text: 'We retain enquiry information only for as long as reasonably necessary for business, communication, legal or operational purposes.',
        },
      ],
    },
    {
      heading: '8. Your Rights',
      blocks: [
        { type: 'p', text: 'You may contact us to:' },
        {
          type: 'ul',
          items: [
            'Ask what personal information we hold about you',
            'Request correction of inaccurate information',
            'Request deletion of your information where applicable',
            'Ask questions about how your information is used',
          ],
        },
      ],
    },
    {
      heading: '9. Third-Party Services',
      blocks: [
        {
          type: 'p',
          text: 'Our website or forms may use third-party services such as Google Forms, Google Analytics, Meta advertising technologies or other tools.',
        },
        {
          type: 'p',
          text: 'These services may process information according to their respective privacy policies.',
        },
      ],
    },
    {
      heading: '10. Contact Us',
      blocks: [
        {
          type: 'p',
          text: 'If you have questions about this Privacy Policy or how your information is handled, contact us:',
        },
        { type: 'contact' },
      ],
    },
    {
      heading: '11. Changes to This Policy',
      blocks: [
        {
          type: 'p',
          text: 'We may update this Privacy Policy from time to time. Any changes will be published on this page with an updated revision date.',
        },
      ],
    },
  ],
}

export const TERMS = {
  slug: '/terms',
  title: 'Terms & Conditions',
  updated: LAST_UPDATED,
  intro: [
    'Welcome to the website of Onrolling Media Production (“Onrolling,” “we,” “us,” or “our”). By accessing or using our website, you agree to the following Terms & Conditions.',
    'If you do not agree with these terms, please do not use this website.',
  ],
  sections: [
    {
      heading: '1. About Our Website',
      blocks: [
        {
          type: 'p',
          text: 'This website provides information about Onrolling Media Production, our video production services, portfolio, projects, capabilities and related services.',
        },
        {
          type: 'p',
          text: 'The information provided on this website is for general informational purposes and may be updated or changed without prior notice.',
        },
      ],
    },
    {
      heading: '2. Our Services',
      blocks: [
        {
          type: 'p',
          text: 'Onrolling Media Production provides video production and related creative services, which may include:',
        },
        {
          type: 'ul',
          items: [
            'Concept development',
            'Creative direction',
            'Scriptwriting',
            'Pre-production',
            'Production and filming',
            'Photography',
            'Editing and post-production',
            'Motion graphics',
            'Colour grading',
            'Sound design',
            'Commercial and brand films',
            'Social media content',
            'Corporate and promotional videos',
          ],
        },
        {
          type: 'p',
          text: 'The exact scope, deliverables, timelines, pricing and other conditions for a project will be agreed upon separately with the client through a quotation, proposal, work order, service agreement or other written communication.',
        },
        {
          type: 'p',
          text: 'Information about services displayed on this website does not constitute a binding offer or guarantee that a particular service will be available.',
        },
      ],
    },
    {
      heading: '3. Enquiries',
      blocks: [
        {
          type: 'p',
          text: 'You may submit an enquiry through our website, Google Forms or other enquiry channels.',
        },
        {
          type: 'p',
          text: 'Submitting an enquiry does not create a client relationship or guarantee that Onrolling will accept or undertake the proposed project.',
        },
        {
          type: 'p',
          text: 'We may contact you using the information provided in your enquiry to discuss your requirements, provide information, prepare a proposal or quotation, or follow up regarding your enquiry.',
        },
        {
          type: 'p',
          text: 'Your personal information is handled in accordance with our Privacy Policy.',
          link: { to: '/privacy', label: 'Privacy Policy' },
        },
      ],
    },
    {
      heading: '4. Quotes and Project Agreements',
      blocks: [
        {
          type: 'p',
          text: 'Project pricing, deliverables, timelines, payment schedules, revisions, cancellation terms, intellectual property rights and other project-specific conditions will be communicated and agreed upon separately.',
        },
        {
          type: 'p',
          text: 'Where a written agreement, quotation, proposal or service agreement exists between Onrolling and a client, the terms of that agreement will govern the relevant project.',
        },
      ],
    },
    {
      heading: '5. Intellectual Property',
      blocks: [
        {
          type: 'p',
          text: 'Unless otherwise stated, the content appearing on this website—including but not limited to:',
        },
        {
          type: 'ul',
          items: ['Videos', 'Images', 'Photographs', 'Graphics', 'Logos', 'Text', 'Designs', 'Branding', 'Website layout'],
        },
        {
          type: 'p',
          text: 'is owned by or licensed to Onrolling Media Production and is protected by applicable intellectual property laws.',
        },
        {
          type: 'p',
          text: 'You may not copy, reproduce, distribute, modify, publish, sell or commercially exploit our website content without prior written permission.',
        },
      ],
    },
    {
      heading: '6. Portfolio and Client Work',
      blocks: [
        {
          type: 'p',
          text: 'Our website and social media channels may display selected projects, campaigns, photographs, videos or other creative work produced by Onrolling.',
        },
        {
          type: 'p',
          text: 'Where applicable, such work may belong to or be subject to rights held by our clients, partners, talent, artists, music licensors or other third parties.',
        },
        {
          type: 'p',
          text: 'We will use client work in our portfolio or promotional materials only where we have the appropriate rights or permission to do so.',
        },
      ],
    },
      {
      heading: '7. Third-Party Content and Links',
      blocks: [
        {
          type: 'p',
          text: 'Our website may contain links to third-party websites or services, including platforms such as Instagram, YouTube, Google and other external services.',
        },
        {
          type: 'p',
          text: 'We do not control or guarantee the availability, accuracy, security or privacy practices of third-party websites.',
        },
        {
          type: 'p',
          text: 'Your use of third-party websites is subject to their respective terms and policies.',
        },
      ],
    },
    {
      heading: '8. Website Availability',
      blocks: [
        { type: 'p', text: 'We make reasonable efforts to keep our website accurate and available.' },
        { type: 'p', text: 'However, we do not guarantee that:' },
        {
          type: 'ul',
          items: [
            'The website will always be available;',
            'The website will be free from errors;',
            'All information will always be current or complete; or',
            'The website will be free from viruses or other harmful components.',
          ],
        },
        {
          type: 'p',
          text: 'We may modify, suspend or discontinue any part of the website without prior notice.',
        },
      ],
    },
    {
      heading: '9. Prohibited Use',
      blocks: [
        { type: 'p', text: 'You agree not to use our website to:' },
        {
          type: 'ul',
          items: [
            'Violate applicable laws or regulations;',
            'Attempt to gain unauthorized access to our website or systems;',
            'Copy or misuse our intellectual property;',
            'Introduce malicious software or harmful code;',
            'Interfere with the operation or security of the website; or',
            'Use information obtained from the website for unlawful or unauthorized purposes.',
          ],
        },
      ],
    },
    {
      heading: '10. No Guarantee of Results',
      blocks: [
        {
          type: 'p',
          text: 'Examples, portfolio projects, case studies and other materials displayed on our website represent previous work and experiences.',
        },
        {
          type: 'p',
          text: 'They should not be interpreted as a guarantee that a future project will achieve identical creative, commercial, advertising or business results.',
        },
        {
          type: 'p',
          text: 'Project outcomes can depend on factors outside our control, including client requirements, budget, distribution, audience, market conditions and third-party platforms.',
        },
      ],
    },
    {
      heading: '11. Limitation of Liability',
      blocks: [
        {
          type: 'p',
          text: 'To the extent permitted by applicable law, Onrolling Media Production shall not be liable for losses or damages arising solely from your use of or inability to use this website or reliance on information presented on the website.',
        },
        {
          type: 'p',
          text: 'This provision does not exclude liability that cannot legally be excluded or limited under applicable law.',
        },
      ],
    },
    {
      heading: '12. Privacy',
      blocks: [
        {
          type: 'p',
          text: 'Information submitted through our website or enquiry forms is handled in accordance with our Privacy Policy.',
          link: { to: '/privacy', label: 'Privacy Policy' },
        },
        {
          type: 'p',
          text: 'Please review our Privacy Policy to understand how we collect, use and protect personal information.',
        },
      ],
    },
    {
      heading: '13. Changes to These Terms',
      blocks: [
        { type: 'p', text: 'We may update these Terms & Conditions from time to time.' },
        {
          type: 'p',
          text: 'Any updated version will be published on this page along with the revised “Last Updated” date.',
        },
        {
          type: 'p',
          text: 'Your continued use of the website after changes are published constitutes your acceptance of the updated terms, to the extent permitted by applicable law.',
        },
      ],
    },
    {
      heading: '14. Governing Law',
      blocks: [
        {
          type: 'p',
          text: 'These Terms & Conditions shall be governed by and interpreted in accordance with the applicable laws of India.',
        },
        {
          type: 'p',
          text: 'Any disputes relating to the use of this website shall be subject to the applicable jurisdiction agreed between the parties, subject to applicable law.',
        },
      ],
    },
    {
      heading: '15. Contact Us',
      blocks: [
        {
          type: 'p',
          text: 'If you have any questions regarding these Terms & Conditions, please contact us:',
        },
        { type: 'contact' },
      ],
    },
  ],
}
