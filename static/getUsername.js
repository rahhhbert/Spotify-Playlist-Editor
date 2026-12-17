
// The function calls the FastAPI route "/api/getusername" and GETS the logged-in user's data as a JSON
// Shows the user's Spotify name in the header in place of the login link.
async function GetUsername() {
    try {
        const loginLink = document.getElementById("loginLink");
        const accountName = document.getElementById("accountName");
        const response = await fetch('/api/getusername');
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }
        const UserData = await response.json(); 

        // Some accounts have no display name, so fall back to the account id
        accountName.textContent = UserData["display_name"] || UserData["id"];
        accountName.hidden = false;
        loginLink.hidden = true;
    }
    catch (error) {
        console.error("Failed to fetch data:", error);
    }
}

GetUsername();
