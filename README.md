# ApostropheCMS essentials starter kit

## Getting started

This Starter Kit, also known as a boilerplate project, serves as a template for initiating new projects and is intended for use in two main ways:

1. **Using Our CLI Tool**: Run our [CLI tool](https://github.com/apostrophecms/cli) to clone this template locally, install its dependencies, and set up an initial admin user. You accomplish this using:
   
   `apos create <my-project-name>`
  
2. **Manual Setup**: Manually `git clone` this repository and install its dependencies using `npm install`. Add an initial admin user with `node app @apostrophecms/user:add admin admin`.

For those who need to create multiple projects with additional base modules, consider [forking this repository](https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/about-forks) into your organizational or personal GitHub account. Customize it to fit your needs. To use your customized template, run the following CLI command:

  `apos create <project-name> --starter=<repo-name>`

Here, `<repo-name>` should be the URL of your forked repository, excluding the `https://github.com/` part.

**Note: This template is NOT designed to be installed into an existing project.**

## Running the project

Run `npm run dev` to build the Apostrophe UI and start the site up. Remember, this is during alpha development, so we're all in "dev mode." The `dev` script will watch for saves in client-side CSS and Javascript and trigger a build and page refresh if they are detected. It will also restart the app when server-side code is saved.

## Making it your own

This boilerplate is designed so you can install and start running it right away. If you are starting a project that will go into production one day, there are a few things you should be sure to check:

- [ ] **Update the shortname.** You don't need to perform this step if you created your project using the CLI tool. The `shortname` option in `app.js` is used for the database name (unless another is given in the `@apostrophecms/db` module). You should change this to an appropriate project name before you start adding any users or content you would like to keep.
- [ ] **Update the Express.js session secret.** The secret is set to `undefined` initially in the `modules/@apostrophecms/express/index.js` file. You should update this to a unique string.
- [ ] **Decide if you want hot reloading on.** This boilerplate uses nodemon to restart the app when files are changed. In `modules/@apostrophecms/asset/index.js` there is an option enabled to refresh the browser on restart. If you like this, do nothing. If you don't, remove the option or set it to `false`. The option has no effect when the app is in production.
- [ ] **Update the `className` options in `app.js`.** This option is set for core widget types to provide CSS styling hooks. It is namespaced with `bp-` for "boilerplate." You will likely want to update that to match your general CSS class naming practices.

## You really want the docs

Right now, [all the juicy info is in the ApostropheCMS docs](https://docs.apostrophecms.org), so head over there and start reading! This boilerplate project is a fun introduction to the UI, but you'll want to know more to really try it out.

{"pages":1,"currentPage":1,"results":[{"_id":"pj7d4arleokjvrz3s4jr2p2u:en:published","aposDocId":"pj7d4arleokjvrz3s4jr2p2u","aposLocale":"en:published","lastPublishedAt":"2025-10-06T19:53:09.511Z","slug":"new-folder","title":"New Folder","description":"","visibility":"public","archived":false,"type":"folder","aposMode":"published","metaType":"doc","createdAt":"2025-10-06T19:53:09.511Z","titleSortified":"new folder","updatedAt":"2025-10-06T19:53:09.511Z","cacheInvalidatedAt":"2025-10-06T19:53:09.511Z","updatedBy":{"_id":"zvh0xr72btnxucmf2fs6nrgu","title":"my-user","username":"my-user"},"highSearchText":"new folder new folder new folder new folder public","highSearchWords":["new","folder","public"],"lowSearchText":"new folder new folder new folder new folder public","searchSummary":"","presentationsIds":[],"presentationsFields":{},"_create":true,"_edit":true,"_publish":true,"_delete":true,"_presentations":[]},{"_id":"vyb0kpjo2m8823n44g4fgsbp:en:published","aposDocId":"vyb0kpjo2m8823n44g4fgsbp","aposLocale":"en:published","lastPublishedAt":"2025-10-06T19:43:52.158Z","slug":"stagiaires","title":"Stagiaires","description":"gooo","visibility":"public","archived":false,"type":"folder","aposMode":"published","metaType":"doc","createdAt":"2025-10-06T19:33:20.026Z","titleSortified":"stagiaires","updatedAt":"2025-10-06T19:43:52.172Z","cacheInvalidatedAt":"2025-10-06T19:43:52.172Z","updatedBy":{"_id":"zvh0xr72btnxucmf2fs6nrgu","title":"my-user","username":"my-user"},"highSearchText":"stagiaires stagiaires stagiaires gooo stagiaires public","highSearchWords":["stagiaires","gooo","public"],"lowSearchText":"stagiaires stagiaires stagiaires gooo stagiaires public","searchSummary":"","presentationsIds":["k2p628f000lm99cd5pw0la4w"],"presentationsFields":{"k2p628f000lm99cd5pw0la4w":{}},"_create":true,"_edit":true,"_publish":true,"_delete":true,"_presentations":[{"_id":"k2p628f000lm99cd5pw0la4w:en:published","aposDocId":"k2p628f000lm99cd5pw0la4w","aposLocale":"en:published","lastPublishedAt":"2025-10-06T19:43:41.177Z","slug":"dsfsfsdfs","title":"dsfsfsdfs","description":"sdfsdfsdf","visibility":"public","archived":false,"type":"presentation","aposMode":"published","metaType":"doc","createdAt":"2025-10-06T19:33:31.172Z","titleSortified":"dsfsfsdfs","updatedAt":"2025-10-06T19:43:41.189Z","cacheInvalidatedAt":"2025-10-06T19:43:52.172Z","updatedBy":{"_id":"zvh0xr72btnxucmf2fs6nrgu","title":"my-user","username":"my-user"},"highSearchText":"dsfsfsdfs dsfsfsdfs dsfsfsdfs sdfsdfsdf dsfsfsdfs public","highSearchWords":["dsfsfsdfs","sdfsdfsdf","public"],"lowSearchText":"dsfsfsdfs dsfsfsdfs dsfsfsdfs sdfsdfsdf dsfsfsdfs public","searchSummary":"","slidesIds":["t25hoa7wca1wsoqmn5l1v99j"],"slidesFields":{"t25hoa7wca1wsoqmn5l1v99j":{}},"relatedReverseIds":["vyb0kpjo2m8823n44g4fgsbp"],"_create":true,"_edit":true,"_publish":true,"_delete":true,"_fields":{}}]}]}