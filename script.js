/* Reset */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: Arial, sans-serif;
  line-height: 1.6;
  background: #e0f7ff;
  color: #333;
  scroll-behavior: smooth;
}

/* Navbar */
.navbar {
  position: fixed;
  top: 0;
  width: 100%;
  background: rgba(0, 188, 212, 0.9);
  padding: 15px 0;
  z-index: 1000;
  box-shadow: 0 2px 5px rgba(0,0,0,0.2);
  transition: all 0.3s ease;
}

.navbar.scrolled {
  background: #00bcd4;
  box-shadow: 0 4px 10px rgba(0,0,0,0.3);
}

.navbar ul {
  list-style: none;
  display: flex;
  justify-content: center;
  gap: 30px;
}

.navbar ul li a {
  color: white;
  text-decoration: none;
  padding: 5px 10px;
  border-radius: 5px;
  transition: 0.3s;
}

.navbar ul li a:hover,
.navbar ul li a.active {
  background: rgba(255,255,255,0.2);
  text-shadow: 0 0 10px #fff;
}

/* Home Section */
#home {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(to right, #c0f0ff, #80dfff);
  padding-top: 60px;
}

.home-container {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  max-width: 1100px;
  margin: auto;
  padding: 50px 20px;
}

.home-text {
  flex: 1;
  min-width: 300px;
}

.home-text h1 {
  font-size: 3rem;
  margin-bottom: 20px;
}

.home-text p {
  font-size: 1.1rem;
  margin-bottom: 15px;
}

.home-text .btn {
  background: #00bcd4;
  color: white;
  padding: 10px 20px;
  border-radius: 5px;
  text-decoration: none;
  display: inline-block;
  margin-top: 15px;
  transition: 0.3s;
}

.home-text .btn:hover {
  background: #028a96;
}

.home-text .social-links {
  margin-top: 20px;
  display: flex;
  gap: 15px;
}

.home-text .social-links a {
  color: #00bcd4;
  text-decoration: none;
  font-weight: bold;
}

.home-photo {
  flex: 1.2;
  display: flex;
  justify-content: center;
  min-width: 300px;
}

.home-photo img {
  max-width: 500px;
  width: 100%;
  border-radius: 15px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.2);
  object-fit: cover;
}

/* About Box */
.about-box {
  background: #e0f7ff;
  border: 2px solid #00bcd4;
  border-radius: 15px;
  padding: 30px 25px;
  max-width: 700px;
  margin: 0 auto;
  box-shadow: 0 6px 20px rgba(0,0,0,0.1);
  text-align: left;
}

.about-box:hover {
  transform: translateY(-5px);
  box-shadow: 0 10px 25px rgba(0,0,0,0.15);
}

.about-box ul {
  list-style: disc inside;
  line-height: 1.8;
}

.about-box ul li {
  margin-bottom: 12px;
}

/* Skills Section */
#skills {
  background: #e0f7ff;
}

#skills ul {
  list-style: none;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 15px;
}

#skills ul li {
  background: #00bcd4;
  color: white;
  padding: 10px 20px;
  border-radius: 
