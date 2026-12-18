# Spotify-Playlist-Editor
![trailer](docs/trailer.gif)

This project serves mainly for one purpose and its to edit between Spotify playlists for better user flow.  

Spotify does not have a way to natively transfer or add songs collectively from one playlist to another but a rather ineffecient way of doing it one by one, which makes the task monotonous and tedious (especially when there are many songs).
    
## Demo
Picking a source playlist, ticking two songs and adding them to another playlist:

![demo](docs/demo.gif)

![screenshot](docs/screenshot.jpg)


HOW TO NAVIGATE:

#1. Login to Spotify

#2. Select a source playlist   

#3. Select the tracks to transfer

#4. Select a target playlist

#5. Click confirm


All the songs you selected should be in the target playlist now!

## Run it locally
Built with FastAPI, spotipy and plain HTML/CSS/JS. Needs Python 3.9+ and a Spotify Premium account.

1. Create an app in the [Spotify developer dashboard](https://developer.spotify.com/dashboard).
   - Add `http://127.0.0.1:8000/callback` as a redirect URI.
   - Add your Spotify account under User Management (development mode allows up to 5 users).
2. Install the dependencies: `pip install -r requirements.txt`
3. Copy `.env.example` to `.env` and fill in your app's client id and secret.
4. Start the server: `uvicorn main:app --reload`
5. Open http://127.0.0.1:8000 and log in to Spotify.

## DISCLAIMER
As of Spotify's February 2026 API policy change, this app only works on playlists
you own. Anything that isn't yours — saved playlists from other users,
Spotify-generated ones — can't be read or modified.


