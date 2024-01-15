<!--
👋 “Hey” from the Praxis team

This README is only intended to serve as a placeholder to aide users in generating their Praxis app after initializing their new TAP project. It can be safely deleted post-Praxis-generation.
-->

# Praxis + TAP Quick Start

If you’re reading this - you’ve successfully created a new TAP project with [Praxis](https://praxis.target.com/).

The initial Vela deployment should be doing this right now:

- generating a new Praxis app
- creating a Docker image using the generated Praxis files
- publishing the Docker image to Artifactory
- committing the new app to git, overwriting the scaffolded `.vela.yml` file and this README.

The new README has more information about Praxis and instructions how to use your app.

## Before Going Further...

Before you start, ensure you have completed [Praxis development setup](https://praxis.target.com/getting-started/development-setup).

### Troubleshooting

In the event TAP, Vela, or Praxis error out during quick start, you can likely recover. If you are reading this file, it means most of the work is already done.

#### First, Clone This Repository

Clone this repository to your local machine using your method of choice.

On the command line, it looks something like this:

```bash
# go to where you store your source code
cd ~/src

# clone the repository to a local copy
git clone git@git.target.com:coexistence/osmdynamicmapsclientcode.git

# navigate to the new directory
cd osmdynamicmapsclientcode
```

#### Repository Empty? Generate the Praxis app

Follow the Praxis [generation instructions](https://praxis.target.com/getting-started/create-a-praxis-app).

The gist is this:

```bash
# generate the app in the empty git repository TAP created.
# do not forget the period (generate into the current directory)
npx create-praxis-app .
```

#### Vela Error?

Go to [the Vela page for osmdynamicmapsclientcode](https://vela.prod.target.com/coexistence/osmdynamicmapsclientcode) and check if everything is green. If not, refer to the build logs.

### TAP Cluster Not Live

Go to [the TAP dashboard](https://tapui.prod.platform.target.com) and find your app. Sometimes a refresh is necessary in order to view cluster links on the overview.
