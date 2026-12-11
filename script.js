
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: Arial, sans-serif;
    background: #0f172a;
    color: white;
}

header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 25px 8%;
    background: #111827;
}

header h2 {
    color: #38bdf8;
}

nav a {
    color: white;
    text-decoration: none;
    margin-left: 20px;
}

#home {
    min-height: 80vh;
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 40px;
}

#home h1 {
    font-size: 45px;
    color: #38bdf8;
}

#home h2 {
    margin: 15px 0;
}

#home p {
    margin-bottom: 25px;
}

#home a {
    background: #38bdf8;
    color: #0f172a;
    padding: 12px 20px;
    text-decoration: none;
    border-radius: 8px;
}

#home img {
    width: 250px;
    height: 250px;
    object-fit: cover;
    border-radius: 50%;
    border: 5px solid #38bdf8;
}

section:not(#home) {
    padding: 60px 8%;
    text-align: center;
}

section h2 {
    color: #38bdf8;
    margin-bottom: 20px;
}

@media (max-width: 600px) {
    header {
        flex-direction: column;
        gap: 20px;
    }

    nav a {
        margin: 5px;
    }

    #home {
        flex-direction: column-reverse;
        text-align: center;
        gap: 30px;
    }

    #home h1 {
        font-size: 32px;
    }
}
