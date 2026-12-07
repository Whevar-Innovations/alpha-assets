import {defineConfig} from 'sanity'
import {structureTool} from 'sanity/structure'
import {visionTool} from '@sanity/vision'
import {schemaTypes} from './schemas'

export default defineConfig({
  name: 'default',
  title: 'Alpha Asset Managers',
  projectId: '4earmfty',
  dataset: 'production',

  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Alpha Asset Managers')
          .items([
            S.listItem().title('🏠 Home Page').child(S.document().schemaType('homePage').documentId('homePage')),
            S.listItem().title('📄 About Page').child(S.document().schemaType('aboutPage').documentId('aboutPage')),
            S.listItem().title('💼 Invest Page').child(S.document().schemaType('investPage').documentId('investPage')),
            S.listItem().title('📰 News & Insights').child(S.document().schemaType('newsPage').documentId('newsPage')),
            S.listItem().title('📞 Contact Page').child(S.document().schemaType('contactPage').documentId('contactPage')),
            S.listItem().title('🎯 Careers Page').child(S.document().schemaType('careersPage').documentId('careersPage')),
            S.listItem().title('🧮 Pension Calculator').child(S.document().schemaType('pensionCalculatorPage').documentId('pensionCalculatorPage')),
            S.listItem().title('⚖️ Risk Advisory').child(S.document().schemaType('riskAdvisoryPage').documentId('riskAdvisoryPage')),
            S.divider(),
            S.listItem().title('💼 Services').child(S.documentTypeList('service').title('Investment Services')),
            S.listItem().title('📝 Articles').child(S.documentTypeList('article').title('News Articles')),
            S.listItem().title('🏷️ Article Categories').child(S.documentTypeList('articleCategory').title('Article Categories')),
            S.listItem().title('✍️ Authors').child(S.documentTypeList('author').title('Authors')),
            S.listItem().title('👥 Team Members').child(S.documentTypeList('teamMember').title('Team Members')),
            S.listItem()
              .title('🎯 Job Vacancies')
              .child(
                S.list()
                  .title('Job Vacancies')
                  .items([
                    S.listItem()
                      .title('🟢 Live now')
                      .child(
                        S.documentList()
                          .title('Live now')
                          .filter('_type == "jobVacancy" && status == "Open" && (!defined(deadline) || deadline >= string::split(string(now()), "T")[0])')
                          .defaultOrdering([{field: 'deadline', direction: 'asc'}])
                      ),
                    S.listItem()
                      .title('🟠 Closing within 7 days')
                      .child(
                        S.documentList()
                          .title('Closing within 7 days')
                          .filter(
                            '_type == "jobVacancy" && status == "Open" && defined(deadline) && deadline >= string::split(string(now()), "T")[0] && dateTime(deadline + "T00:00:00Z") <= dateTime(now()) + 60*60*24*7'
                          )
                          .defaultOrdering([{field: 'deadline', direction: 'asc'}])
                      ),
                    S.listItem()
                      .title('🔴 Expired')
                      .child(
                        S.documentList()
                          .title('Expired')
                          .filter('_type == "jobVacancy" && status == "Open" && defined(deadline) && deadline < string::split(string(now()), "T")[0]')
                          .defaultOrdering([{field: 'deadline', direction: 'desc'}])
                      ),
                    S.listItem()
                      .title('⚪ Drafts & closed')
                      .child(
                        S.documentList()
                          .title('Drafts & closed')
                          .filter('_type == "jobVacancy" && status in ["Draft", "Closed"]')
                      ),
                    S.divider(),
                    S.listItem().title('All vacancies').child(S.documentTypeList('jobVacancy').title('All Job Vacancies')),
                  ])
              ),
            S.listItem().title('📜 Policy Pages').child(S.documentTypeList('policyPage').title('Policy Pages')),
            S.divider(),
            S.listItem().title('⚙️ Site Settings').child(S.document().schemaType('siteSettings').documentId('siteSettings')),
          ]),
    }),
    visionTool()
  ],

  schema: {
    types: schemaTypes,
  },
})
