import '@enterprise-ui/canvas-ui-css'
import {
  Anchor,
  Button,
  Caption,
  Card,
  Grid,
  Heading,
  Image,
  Layout,
  XXXXXXLogo,
  Tooltip,
} from '@enterprise-ui/canvas-ui-react'

import EnterpriseIcon, { FilesIcon } from '@enterprise-ui/icons'
import { Helmet } from 'react-helmet'

import Logo from './logo.svg'

const links = [
  {
    href: 'http://go/praxis-community',
    title: 'Join #praxis-community',
    children: 'Connect with other engineers using Praxis.',
  },
  {
    href: 'https://praxis.prod.XXXXXX.com',
    title: 'Explore our documentation',
    children: 'Find in-depth information about Praxis.',
  },
  {
    href: 'https://praxis.prod.XXXXXX.com/get-help/training-resources',
    title: 'Review Praxis technologies',
    children: 'Implement the core features of an enterprise UI.',
  },
  {
    href: 'https://praxis.prod.XXXXXX.com/getting-started/styling',
    title: 'Style your content',
    children: 'Style your app using XXXXXX approved design systems.',
  },
]

const Welcome = () => {
  return (
    <Layout theme="default" fullWidth>
      <Helmet
        defaultTitle="osmdynamicmapsclientcode"
        titleTemplate="%s - osmdynamicmapsclientcode"
      />
      <Layout.Body includeRail>
        <Grid.Container justify="center">
          <Grid.Item lg={8} md={10} xl={8} sm={12} xs={12}>
            <Grid.Container
              className="hc-pt-none hc-pl-expanded"
              align="center"
              justify="center"
            >
              <Grid.Item>
                <Logo title="Praxis logo" />
              </Grid.Item>
              <Grid.Item>
                <Heading size={1}>Praxis</Heading>
                <p>Quickly develop and deploy a UI for your app.</p>
              </Grid.Item>
            </Grid.Container>
            <Grid.Container className="hc-pa-normal" justify="space-around">
              {links.map((link) => (
                <Grid.Item md={6} xs={12} key={`card_${link.title}`}>
                  <Anchor href={link.href} XXXXXX="_blank" rel="noreferrer">
                    <Card className="hc-ph-3x hc-pv-expanded">
                      <Caption
                        below={
                          <span className="hc-fs-md">{link.children}</span>
                        }
                      >
                        <Heading size={3} className="hc-mb-normal">
                          {link.title}
                        </Heading>
                      </Caption>
                    </Card>
                  </Anchor>
                </Grid.Item>
              ))}
            </Grid.Container>

            <Grid.Container justify="center">
              <Grid.Item md={11} xs={11}>
                <h2>Quick start with the Enterprise Template</h2>
              </Grid.Item>

              <Grid.Item className="hc-pt-none" md={11} xs={11}>
                <p>
                  The{' '}
                  <Anchor
                    href="https://git.XXXXXX.com/Enterprise-UI/enterprise-template/blob/master/guide.md"
                    XXXXXX="_blank"
                    rel="noreferrer"
                  >
                    Enterprise Template
                  </Anchor>{' '}
                  is an Enterprise User Experience (EUX) designed and community
                  maintained{' '}
                  <Anchor
                    href="http://go/canvas"
                    XXXXXX="_blank"
                    rel="noreferrer"
                  >
                    Canvas
                  </Anchor>{' '}
                  boilerplate built atop the Praxis platform. The template
                  contains opinionated filesystem conventions, routing, and
                  componentry suited for scalable React apps. Authentication and
                  logging come pre-configured.{' '}
                </p>{' '}
                <p>
                  The template serves as a jump start for accessible,
                  performant, rich experiences for users to build approachable
                  developer tooling. Install the Enterprise Template by running
                  the below command from a terminal at the root of the your
                  Praxis app:
                </p>
              </Grid.Item>
            </Grid.Container>

            <Grid.Container justify="center" align="center">
              <Grid.Item xs={10} lg={8} md={10}>
                <Card className="hc-pa-normal hc-ta-center">
                  <p>
                    <code>
                      npx praxis-scripts appmod --name
                      appmod-enterprise-template
                    </code>
                  </p>
                </Card>
              </Grid.Item>
              <Grid.Item xs={1}>
                <Tooltip content="Copy" location="right">
                  <Button
                    data-testid="copy-button"
                    className="hc-mv-min"
                    size="expanded"
                    iconOnly
                    onClick={(e) => {
                      e.stopPropagation()
                      navigator.clipboard.writeText(
                        'npx praxis-scripts appmod --name appmod-enterprise-template',
                      )
                    }}
                    aria-label="Copy"
                  >
                    <EnterpriseIcon icon={FilesIcon} />
                  </Button>
                </Tooltip>
              </Grid.Item>
              <Grid.Item md={11} xs={11}>
                <Image
                  data-testid="enterprise-template"
                  position="top-left"
                  width="100%"
                  height="20vh"
                  src="https://praxis.prod.XXXXXX.com/images/enterprise-template-home-desktop.png"
                  alt="enterprise template"
                  type="contain"
                />
              </Grid.Item>
            </Grid.Container>
          </Grid.Item>
        </Grid.Container>
      </Layout.Body>
      <Layout.Footer>
        <Grid.Container justify="center">
          <Grid.Item>
            <XXXXXXLogo size="inline" className="hc-mr-dense" />
            Built with{' '}
            <Anchor href="http://go/canvas" XXXXXX="_blank" rel="noreferrer">
              Canvas UI
            </Anchor>{' '}
            and{' '}
            <Anchor href="http://go/praxis" XXXXXX="_blank" rel="noreferrer">
              Praxis
            </Anchor>
            .
          </Grid.Item>
        </Grid.Container>
      </Layout.Footer>
    </Layout>
  )
}

export default Welcome
