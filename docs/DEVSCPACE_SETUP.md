# Devspace Setup Documentation

## Overview

This document explains how DevSpace is used in this project, what the existing configuration files (`devspace.yaml` and `devspace_start`) do, and what developers need to install in order to run the development environment inside Kubernetes.

DevSpace provides a fully containerized development workflow with:

- File synchronization
- Port forwarding
- Hot reload
- Automatic container restarts
- Kubernetes-based dev environments

## Required Tools

### 1. AWS CLI (Version 2 Recommended)

Used to authenticate your local machine with AWS.

It is **recommended to install AWS CLI version 2** because it enables the ability to log in using **AWS SSO**. Version 2 includes built-in SSO support and provides a smoother authentication workflow for accessing the EKS (Amazon Elastic Kubernetes Service) cluster.

**1. Install AWS CLI v2**

Official installation link: [https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html#getting-started-install-instructions](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html#getting-started-install-instructions)

**2. Verify Installation**

```bash
aws --version
```

You should see a version starting with `aws-cli/2`. Example:

```bash
aws-cli/2.31.37 Python/3.13.9 Windows/11 exe/AMD64
```

**3. Check AWS Portal Access**

Check access to the AWS portal: [https://cv-library.awsapps.com/start/#/?tab=accounts](https://cv-library.awsapps.com/start/#/?tab=accounts)

You should be able to see this cluster: **Resume Library Ops (243922221670)**

### 2. DevSpace CLI

DevSpace is the main tool used to start and manage the Kubernetes development environment for this project.

**1. Install DevSpace**

```bash
npm install -g devspace
```

**2. Verify installation**

```bash
devspace version
```

**Notes for Windows Users**

On Windows, you might occasionally encounter issues with the npm-installed binary. In such cases, it can be better to use the standalone `.exe` file.

1. Download the latest Windows DevSpace binary (devspace.exe) from:
   [https://github.com/devspace-sh/devspace/releases](https://github.com/devspace-sh/devspace/releases)

2. Install it. It should be placed in a folder included in your system PATH:

    ```bash
    C:\Users\<your-user>\AppData\Roaming\npm\bin
    ```

    > Note: The `AppData` folder is hidden by default in Windows Explorer.

    **How to open the hidden AppData folder:**
    1. Open the Run dialog
    2. Type: `%APPDATA%`
    3. Press Enter. Then navigate to the `\npm\bin` folder and verify that `devspace.exe` is present

    By default, DevSpace may work only in **Git Bash**. To run it from any terminal (e.g., PowerShell), add this folder to your **User Path environment variables** if it isn’t already. Here is how you can do that: [https://stackoverflow.com/a/77172591](https://stackoverflow.com/a/77172591)

    Example paths to add for the **"User variables"** section:

    ```bash
    C:\Users\{USER}\AppData\Roaming\npm\bin
    C:\Program Files\Git\bin - check for this command as well
    ```

    Also check your **"System variables"** section:

    ```bash
    C:\Program Files\Git\bin
    ```

    After updating the PATH, verify installation in any terminal:

    ```bash
    devspace version
    ```

### 3. Helm

Helm is a package manager for Kubernetes. The DevSpace deployment uses Helm charts, so having Helm installed locally makes it easier to inspect, upgrade, or customize deployments.

**1. Install Helm**

Official installation guide: [https://helm.sh/docs/intro/install/#from-chocolatey-windows](https://helm.sh/docs/intro/install/#from-chocolatey-windows)

**2. Verify installation**

```bash
helm version
```

## How to Run DevSpace

Follow these steps to start the development environment:

**1. Make sure you are connected to the VPN and have PUBLIC_POSTHOG_KEY in your .env.local file**

**2. Open PowerShell (or any terminal)**

**3. Navigate to the project folder**

**4. Setup namespace (one-time)**

```bash
devspace use namespace recruiter-web-${USER}-dev
```

Example: **recruiter-web-aroshchupkina-dev**

> Note: You only need to run this command once. Afterwards, you can continue using this namespace for development.

**5. Set GitHub token (if required)**

```bash
export GH_ACCESS_TOKEN=your_github_token_here
```

> Note: You don’t need to do this if the token is already set for the recruiter-web app.

**6. Login to AWS ECR**

Open the `.aws/config` file and configure your AWS profile by adding the resume-library profile with the required SSO settings. You can access this file by opening the path: `%USERPROFILE%\.aws\config`.

```bash
# SSO Session
[sso-session cv-library-aws]
sso_start_url = https://cv-library.awsapps.com/start
sso_region = us-east-1
sso_registration_scopes = sso:account:access

[profile resume-library]
sso_session = cv-library-aws
sso_account_id = 243922221670
sso_role_name = DeveloperPermissionSet
region = us-east-1
```

Authenticate so you can pull Helm charts from ECR:

```bash
aws sso login --profile resume-library
```

Then get ECR login password:

```bash
aws ecr get-login-password --profile resume-library --region us-east-1 | helm registry login --username AWS --password-stdin 243922221670.dkr.ecr.us-east-1.amazonaws.com
```

Update config

```bash
aws eks update-kubeconfig --region us-east-1 --name rl-eks-staging --profile resume-library
```

**7. Start development**

Run DevSpace in your configured namespace:

```bash
devspace dev --namespace recruiter-web-${USER}-dev
```

Example: **devspace dev --namespace recruiter-web-aroshchupkina-dev**

This command will:

- Build the dev image
- Deploy the application to the Kubernetes cluster
- Start file synchronization and port forwarding
- Launch the Next.js development server inside the container

**8. Access the application**

After a successful deployment, you should see something like this:

![alt text](devspace.png)

Then you can open the application in your browser.

> Note: For cloud clusters, the forwarded port might not be accessible via http://localhost:3000. Use the network IP provided by DevSpace, for example: http://100.111.223.52:3000

## DevSpace Installation Files

This project contains two main DevSpace-related files: `devspace.yaml` and `devspace_start.sh`. They define how the development environment is configured and started inside Kubernetes.

### `devspace.yaml`

The `devspace.yaml` file is the **primary DevSpace configuration file**. It tells DevSpace how to build, deploy, and run the application in a Kubernetes cluster.

**Images**

This configuration tells DevSpace how to build and push the Docker image for the application.

```yaml
images:
    recruiter-web:
        image: ${DOCKER_REPO}
        dockerfile: docker/${DOCKER_SERVICE_NAME}/Dockerfile
        context: .
        rebuildStrategy: always
        skipPush: false
        tags:
            - ${DOCKER_IMAGE_TAG}
        docker:
            useCli: true
            args:
                - '--no-cache'
                - '--progress=plain'
```

- `recruiter-web` is the image name inside DevSpace.
- `image: ${DOCKER_REPO}` sets the actual Docker registry path where the image will be pushed.
- `dockerfile` specifies the Dockerfile to use when building the image.
- `context` the build context for Docker. Using `.` means the entire project folder is available during docker build, which is the standard setup for Node.js apps.
- `rebuildStrategy: always` forces DevSpace to rebuild the Docker image every time you run `devspace dev`.
- `skipPush: false` tells DevSpace to push the builded image to the remote registry (ECR). This is required because the Kubernetes cluster needs the image pulled from ECR.

    If set to `true`, DevSpace would build locally but not make the image available to the cluster.

- `tags` sets the Docker image tags to use during build and push. It is a dynamic. This ensures the cluster always pulls the correct version.

**Deployments**

Specifies how the application is deployed to Kubernetes. This uses a **Helm chart**.

```yaml
helm:
    chart:
        name: ${HELM_REPO}/golem
        version: 0.0.3
```

A **Helm chart** is a package format for Kubernetes applications. It is similar to how npm packages install Node.js modules.

A Helm chart contains:

- Templates for Kubernetes objects (Deployments, Services, ConfigMaps, Secrets, Ingress, Jobs, etc.)
- Default configuration values
- A flexible system for overriding settings (CPU, memory, replicas, URLs, secrets, etc.)

Instead of manually writing multiple Kubernetes `.yaml` files, we can use **Helm charts** that generate all of these dynamically and consistently. It makes development on EKS easy and automated.

**Dev**

Dev Mode Configuration defines how DevSpace behaves during development (`devspace dev`):

- Synchronizes local files with the container
- Runs the development server (npm run dev) inside the container
- Forwards ports (e.g., 3000 → localhost)
- Excludes heavy folders such as .next or node_modules to optimize syncing
- Automatically restarts containers when code changes (hot reload)

```yaml
dev:
    app:
        imageSelector: ${DOCKER_REPO}
        devImage: ghcr.io/loft-sh/devspace-containers/typescript:18-alpine
        sync:
            - path: ./
              uploadExcludeFile: docker/${DOCKER_SERVICE_NAME}/.dockerignore
        terminal:
            command: ./devspace_start.sh
        ssh:
            enabled: true
        proxyCommands:
            - command: devspace
            - command: kubectl
            - command: helm
            - command: pnpm
            - gitCredentials: true
        ports:
            - port: 3000
        open:
            - url: http://localhost:3000
```

- `imageSelector` tells DevSpace which Kubernetes pod to attach to when entering dev mode. Once found, DevSpace replaces the app container with the dev container (`devImage`).
- `devImage` is the development container image used during `devspace dev`. It contains Node.js, npm / pnpm / yarn, git, debugging tools, a lightweight Alpine Linux OS.

    This provides a fast and optimized environment for local development inside Kubernetes. The app still runs inside Kubernetes, but in a dev-friendly container.

- `sync:` tells DevSpace how to sync your local files to the pod. In this setup, DevSpace syncs all project files except those that are excluded in the `.dockerignore` file, ensuring unnecessary or large files are not transferred.
- `terminal:` is the default command when entering the container. When we run `devspace dev` DevSpace opens a terminal inside the container, and this command executes automatically. It referes to another file, which is described below.
- `proxyCommands:` runs local commands inside Kubernetes automatically.
- `ports:` forwards container port 3000 to `localhost:3000`. The Next.js dev server (running in Kubernetes) becomes available locally. If port 3000 is in use, DevSpace selects another port automatically.

**Summary**

Here is what `devspace.yaml` does:

**1. Builds the Docker image**

DevSpace reads the `images:` section and:

- uses the specified Dockerfile
- builds a new Docker image for the app
- tags it with `${DOCKER_IMAGE_TAG}`
- pushes it to the remote Docker registry (AWS ECR)

This ensures the Kubernetes cluster always pulls the correct version of the app.

**2. Deploys the application using Helm**

The `deployments:` section points to a Helm chart, which contains all the Kubernetes templates (Deployment, Service, Ingress, ConfigMaps, etc.).

DevSpace:

- injects the correct image + tag into Helm
- runs `helm upgrade` automatically
- deploys or updates the application in your namespace (`recruiter-web-${USER}-dev`)

**3. Starts Dev Mode for local development**

The `dev` section replaces the running container with a **development container** that includes Node.js, pnpm, git, and debugging tools.

It also:

- syncs local files to the container
- forwards ports (3000 → localhost)
- opens the app in the browser
- runs startup script
- proxies useful commands (kubectl, helm, pnpm, git)
- restarts the app automatically (hot reload)

This creates a local development experience while running inside Kubernetes.

### `devspace_start.sh`

The `devspace_start.sh` file is a helper script included in the project to simplify launching the development environment through DevSpace. While `devspace.yaml` defines _how_ the application runs in Kubernetes, `devspace_start.sh` provides a convenient way for developers to start everything with a single command.

The `devspace_start` script:

- Installs app dependencies
- Prepares the development environment
- Sets helpful PATH and shell settings
- Shows a welcome message
- Automatically runs the application via `pnpm dev`

It ensures that every DevSpace development container behaves consistently and starts the application reliably with minimal manual work from the developer.
