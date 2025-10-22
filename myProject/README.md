# Authentications - Django + React

Minimal instructions to run the project locally.

Prerequisites
- Python 3.13+
- Node.js & npm (if using frontend)
- git

Backend setup
1. Create and activate venv:
   - Windows PowerShell:
     python -m venv venv
     .\venv\Scripts\Activate.ps1

2. Install dependencies:
   pip install -r requirements.txt

3. Create .env from .env.example and update secrets.

4. Migrate and create superuser:
   python manage.py makemigrations
   python manage.py migrate
   python manage.py createsuperuser

5. Run server:
   python manage.py runserver

Frontend (if used)
- cd frontend
- npm install
- npm run dev

CI
- GitHub Actions workflow included at .github/workflows/ci.yml