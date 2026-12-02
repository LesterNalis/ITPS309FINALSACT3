# Alex Rivera profile — Django

This is a Django project with a responsive dark-mode profile, image uploads, and a starter SQLite database.

## Start the project

In PowerShell, open this folder and run:

```powershell
.\.venv\Scripts\Activate.ps1
python manage.py migrate
python manage.py runserver
```

Then open `http://127.0.0.1:8000/`. If you do not have a Python installation, install Python 3.12 or newer first, then create the local environment and install the project dependencies:

```powershell
py -3.12 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python manage.py migrate
```

PowerShell may block activation scripts. You can run the local Python directly instead, for example `\.venv\Scripts\python.exe manage.py runserver`.

## Project layout

- `config/` — Django project settings and URL routing
- `profiles/` — profile model, image form, views, and admin registration
- `templates/profiles/profile.html` — profile page template
- `static/css/` and `static/js/` — page styling and browser interactions
- `static/media/profile-art.png` — original supplied artwork
- `media/profiles/profile-art.png` — default profile image served by Django
- `requirements.txt` — Django and Pillow dependencies

The profile picture button accepts an image, validates it server-side, saves it in `media/profiles/`, and stores its path on the profile record. Uploaded files and the local database are excluded from source control.

## Admin

Create an administrator account with `python manage.py createsuperuser`, then visit `/admin/` to edit the profile record.
