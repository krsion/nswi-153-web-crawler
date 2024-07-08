import { Text, Heading, Em, Box, Link } from '@radix-ui/themes'

export default function About() {
  const assignment_url =
    'https://webik.ms.mff.cuni.cz/nswi153/seminar-project-webcrawler.html'
  return (
    <>
      <Heading>Web Crawler</Heading>
      <Text as="p">
        Authors: <Em>Ondřej Krsička</Em>, <Em>Filip Štrobl</Em>,{' '}
        <Em>Oliver Lago</Em>
      </Text>
      <Box mx="150px" mt="25px">
        <Text as="p" align="left">
          This application is our solution of the{' '}
          <Link href={assignment_url}>seminar project</Link> from Advanced Web
          Application course.
        </Text>
        <Text as="p" align="left" mt="25px">
          List of pages:
          <ul style={{ listStyle: 'none' }}>
            <li>
              <Em>Sites</Em> - Page for site management (
              <Link href={assignment_url}>
                as specified in section site management
              </Link>
              )
            </li>
            <li>
              <Em>Executions</Em> - Page for execution management (
              <Link href={assignment_url}>
                as specified in section execution management
              </Link>
              )
            </li>
            <li>
              <Em>Graph</Em> - Visualizer for crawled data
            </li>
            <li>
              <Em>About</Em> - this about page
            </li>
          </ul>
        </Text>
        <Text as="p" mt="25px" align="left">
          Used technologies:
          <ul style={{ listStyle: 'none' }}>
            <li>
              <Em>Backend</Em> - C# + ASP.NET Core + EF Core
            </li>
            <li>
              <Em>Frontend</Em> - TypeScript + React + RadixUI Themes and Icons
            </li>
          </ul>
        </Text>
      </Box>
    </>
  )
}
