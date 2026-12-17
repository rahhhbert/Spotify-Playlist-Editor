async function TransferSongs() {
    try{
        
        let target_id = null
        const confirmButton = document.getElementById('selectTargetPlaylist');
        confirmButton.addEventListener('click', async () => {
            event.preventDefault();
            // The line under the "to" dropdown that tells the user what happened
            const transferNote = document.getElementById("transferNote")
            function showNote(text) {
                transferNote.hidden = true
                void transferNote.offsetWidth // lets the fade-in play again, even if the same text is shown twice
                transferNote.textContent = text
                transferNote.hidden = false
            }
            transferNote.hidden = true
            const checkedBoxes = document.querySelectorAll('input[name="source_tracks"]:checked');
            const selectedSongID = Array.from(checkedBoxes).map(cb => cb.value);

            // Nothing ticked: say so and stop here, without sending anything
            if (selectedSongID.length === 0) {
                showNote("no songs are selected, please select a song(s).")
                return
            }

            const targetPlaylist = document.getElementById("allTargetPlaylists")

            target_id = targetPlaylist["value"]
            const payload =
                {
                target_playlist_id: target_id,
                selected_song_ids: selectedSongID
                };

            // Lock (and grey out) the button for at least 2.5 seconds, so a second click can't add the songs twice
            confirmButton.disabled = true
            const wait = new Promise(resolve => setTimeout(resolve, 2500))

            try{
                const response = await fetch("/api/transfersongs", {method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" // Alert FastAPI that JSON is coming
                },
                body: JSON.stringify(payload)
                });
                await wait
                // Check the reply worked before reading it: an error reply isn't JSON
                if (response.ok) {
                    const result = await response.json();
                    console.log(result);
                    showNote("songs added successfully")
                }
                else {
                    console.error("Transfer failed:", response.status);
                }

            }
            catch (error) {
                console.error('Error sending request:', error);
            }
            finally {
                // Unlock once both the 2.5 seconds and the reply are done
                await wait
                confirmButton.disabled = false
            }


            // 3. Use the data
            console.log("Selected Checkboxes:", selectedSongID); 
                    
                }
            
            )   

            }

                catch (error) {
                    console.error("Failed to fetch data:", error);
                }
            
            }
TransferSongs();