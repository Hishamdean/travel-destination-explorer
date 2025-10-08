# Travel Destination Explorer Application

This repo uses [vitejs](https://vite.dev/) with Typscript.

## Requirments

This project requires node v23 and [yarn corepack](https://yarnpkg.com/corepack).

You will need to add a file called `.yarnrc.yml`, and inside that file add the following:

```
nodeLinker: node-modules
```

## Installation

If you have not yet enabled yarn version 4, first you will need to enable corepack:

```bash
$ corepack enable
```

Now you need to set the yarn version you want to use. Best to just set as below:

```bash
$ yarn set version stable
```

Stable is the lastest version but if needed you can set a specific version. Next just run the following:

```bash
$ yarn install
```

Reason for using this `corepack` is just for version controlling the `yarn` version of the project so that in the instance that multiple people work on different projects and run the risk of having different versions. This locks the project to 1 version and will always use this version.

## Running the application

To run the application, as of right now it does not need and `.env`.

```bash
$ yarn dev
```

There is a login page however you may put any email and password, since there won't be any validation checks. Its just a mock page to just have a landing page when you start the application.

# Thoughts

I thinj the main challenge was figuring out how to adapt this project to be more web-centric, rather than focusing on its originally mobile-driven tasjs.

Initially, I considered integrating with the native calendar apps of each operating system that might run this application. However, due to time constraints and to avoid overcomplicating the solution at this stage, I decided to take a more straightforward route by using Google products — primarily Google Calendar and Google Maps.

## Google Calendar

A few challenges came up here, mainly due to the assumption that authentication was already handled. This assumption significantly affects how the Calendar integration works, because without proper authentication, it’s not possible to access the user’s Google Calendar data for validation or display on the dashboard.

So, that was the biggest assumption I had to make in order to proceed.

For example, when suggesting dates and redirecting the user to create an event in Google Calendar, there are only limited parameters I can modify. One example is the event notification time, which defaults to 30 minutes before the event instead of the desired 1-day reminder. Since the user can manually adjust the notification time while creating the event, I decided to rely on that rather than over-engineer a workaround.

## Google Maps

This integration was straightforward since Google Maps data is public. Given that the `data.json` file already includes latitude and longitude fields, it made perfect sense to use those directly.

## Additional notes

One thing that stood out while building this for the web (instead of mobile) was handling responsiveness for both desktop and mobile. I applied UI/UX patterns I’ve previously used and found effective for ensuring a smooth experience across devices.

I also noticed that some of the links in `data.json` were broken — I assumed this was intentional to simulate real-world scenarios — so I handled those cases when loading images on both the main dashboard list and the details page.
