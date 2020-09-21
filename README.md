# COVID Tron 2020
***This guide assumes that you have already setup your environment via the following guide: https://github.com/Villarrealized/DigitalOceanSetup***

## Development Setup

1. Clone the project and run `npm install` in the root directory.
    - This is important for installing the `precommit` git hooks which will run linters for `server` before committing unlinted code.
2. Copy `.example.env` to `.env` in the `server` folder and replace values if needed.
3. In the root project directory, run `docker-compose up` to get the application running.