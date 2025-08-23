"use client";
import { UserDetailContext } from '@/context/UserDetailContext';
import { supabase } from '@/services/supabaseClient';
import React, { useContext, useEffect, useState } from 'react';

// This is a React provider component that will manage the user's state.
// It uses the Supabase authentication listener to ensure the user data is always up-to-date.
function Provider({ children }) {
    // State to hold the current user's information.
    const [user, setUser] = useState(null);

    // useEffect hook with an empty dependency array runs only once when the component mounts.
    useEffect(() => {
        // Set up a listener for authentication state changes.
        // This is the most reliable way to get the user's session in a Supabase app.
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            // Check if a user session exists.
            if (session) {
                // If a session exists, call the function to create or fetch the user.
                CreateOrFetchUser(session.user);
            } else {
                // If there's no session, set the user state to null.
                setUser(null);
                console.log("No active user session.");
            }
        });

        // The cleanup function is important to prevent memory leaks.
        // It unsubscribes from the listener when the component unmounts.
        return () => subscription.unsubscribe();
    }, []); // The empty array means this effect runs only once.

    // This async function fetches the user from your 'Users' table or creates a new one if they don't exist.
    const CreateOrFetchUser = async (supabaseUser) => {
        try {
            // Check if the user already exists in your 'Users' table using their email.
            let { data: Users, error: fetchError } = await supabase
                .from('Users')
                .select("*")
                .eq('email', supabaseUser.email);

            if (fetchError) {
                console.error("Error fetching user from database:", fetchError);
                return;
            }

            // Log the result to the console for debugging purposes.
            console.log("Existing users found:", Users);

            // If no user is found, create a new entry in the 'Users' table.
            if (Users?.length === 0) {
                const { data: newUserData, error: insertError } = await supabase
                    .from("Users")
                    .insert([
                        {
                            // Corrected property access: The user object from Supabase directly contains user_metadata.
                            name: supabaseUser.user_metadata?.name,
                            email: supabaseUser.email,
                            picture: supabaseUser.user_metadata?.picture
                        }
                    ])
                    .select(); // Use .select() to return the newly created object.

                if (insertError) {
                    console.error("Error creating new user:", insertError);
                    return;
                }
                
                // Log the newly created user data.
                console.log("New user created:", newUserData);

                // Set the state with the first item from the returned array.
                if (newUserData && newUserData.length > 0) {
                    setUser(newUserData[0]);
                }
            } else {
                // If the user already exists, set the state with their data.
                setUser(Users[0]);
            }
        } catch (e) {
            console.error("An unexpected error occurred:", e);
        }
    };

    return (
        <UserDetailContext.Provider value={{ user, setUser }}>
            <div>{children}</div>
        </UserDetailContext.Provider>
    );
}

export default Provider;

// Custom hook to easily access the user details from any component.
export const useUser = () => {
    const context = useContext(UserDetailContext);
    if (!context) {
        throw new Error('useUser must be used within a Provider');
    }
    return context;
};