# FocusHacker

**[Try it in your browser](https://ajwadjaved.github.io/FocusHacker/)**. The live demo has no server: your entries stay in your own browser.

**A focus timer that keeps a work diary and shows where your time went.**

React and Chakra UI on the front, Django REST framework behind it.

![Work diary](images/diary.png)

| Focus mode | Analysis |
| --- | --- |
| ![Running timer](images/timer.png) | ![Analysis page](images/analysis.png) |

<sub>Screenshots use sample data.</sub>

## Features

- **Timer** with pause and continue.
- **Work diary.** Every finished session is saved with its tag, and each row can be edited.
- **Analysis.** Total focused time, longest session, day streak, best hour of the day, the last seven days and time per tag.

## Run it

Backend (Python 3.8 to 3.12, Django 3.2):

```sh
cd backend
pip install "django==3.2.*" djangorestframework django-cors-headers
python manage.py migrate
python manage.py runserver
```

Frontend, in a second terminal:

```sh
cd frontend
npm install
npm start
```

Then open http://localhost:3000.

This is a local, single-user project. The API has no authentication, so do not deploy it as it is.
