<?php include("../includes/header.php"); ?>

<style>

/* ===== WORLD CLASS LUXURY LOGIN ===== */

.lux-bg
{
position:fixed;
width:100%;
height:100%;
top:0;
left:0;
z-index:-1;
background:
radial-gradient(circle at 20% 20%,rgba(255,215,0,0.08),transparent 40%),
radial-gradient(circle at 80% 80%,rgba(0,140,255,0.08),transparent 40%),
linear-gradient(135deg,#020617,#04122b);
overflow:hidden;
}

/* PARTICLES */

.lux-bg span
{
position:absolute;
display:block;
width:2px;
height:2px;
background:gold;
animation:float 15s linear infinite;
opacity:0.6;
}

@keyframes float
{
from
{
transform:translateY(100vh);
}
to
{
transform:translateY(-10vh);
}
}

/* WRAPPER */

.lux-wrapper
{
min-height:90vh;
display:flex;
justify-content:center;
align-items:center;
}

/* CARD */

.lux-card
{
width:420px;
padding:45px;
border-radius:25px;

background:rgba(2,6,23,0.6);

backdrop-filter:blur(30px);

border:1px solid rgba(255,215,0,0.25);

box-shadow:
0 0 80px rgba(255,215,0,0.15),
0 0 160px rgba(0,0,0,0.9);

position:relative;
overflow:hidden;
}

/* GOLD BORDER */

.lux-card::before
{
content:"";
position:absolute;
inset:-2px;
border-radius:25px;

background:conic-gradient(
gold,
transparent,
gold,
transparent,
gold
);

animation:spin 8s linear infinite;
}

.lux-card::after
{
content:"";
position:absolute;
inset:2px;
border-radius:23px;
background:rgba(2,6,23,0.9);
}

@keyframes spin
{
100%{transform:rotate(360deg);}
}

.lux-content
{
position:relative;
z-index:2;
}

/* TITLE */

.lux-title
{
text-align:center;
font-size:32px;
color:gold;
margin-bottom:10px;
}

.lux-subtitle
{
text-align:center;
color:#aaa;
margin-bottom:30px;
}

/* INPUT GROUP */

.lux-group
{
position:relative;
margin-bottom:25px;
}

.lux-input
{
width:100%;
padding:15px;
border-radius:12px;
border:1px solid rgba(255,215,0,0.3);
background:rgba(0,0,0,0.4);
color:white;
outline:none;
font-size:15px;
transition:.3s;
}

.lux-input:focus
{
border-color:gold;
box-shadow:0 0 20px rgba(255,215,0,0.5);
}

/* PASSWORD TOGGLE */

.toggle-pass
{
position:absolute;
right:12px;
top:13px;
cursor:pointer;
color:gold;
}

/* STRENGTH BAR */

.strength
{
height:5px;
margin-top:5px;
border-radius:10px;
width:0%;
transition:.3s;
}

/* BUTTON */

.lux-btn
{
width:100%;
padding:15px;
border-radius:30px;
border:none;

background:linear-gradient(45deg,#FFD700,#ffcc00);

font-weight:bold;
cursor:pointer;

transition:.3s;
}

.lux-btn:hover
{
background:white;
box-shadow:0 0 40px rgba(255,215,0,0.8);
transform:translateY(-2px);
}

/* FOOTER */

.lux-footer
{
text-align:center;
margin-top:20px;
color:#aaa;
}

.lux-footer a
{
color:gold;
text-decoration:none;
}

.lux-footer a:hover
{
text-decoration:underline;
}

</style>

<!-- PARTICLE BACKGROUND -->

<div class="lux-bg">

<?php for($i=0;$i<80;$i++){ ?>

<span style="
left:<?php echo rand(0,100); ?>%;
animation-duration:<?php echo rand(10,25); ?>s;
animation-delay:<?php echo rand(0,20); ?>s;
"></span>

<?php } ?>

</div>

<div class="lux-wrapper">

<div class="lux-card">

<div class="lux-content">

<div class="lux-title">
Travel100 Luxury
</div>

<div class="lux-subtitle">
Secure Login Portal
</div>

<form action="login_process.php" method="POST">

<div class="lux-group">

<input type="email"
name="email"
class="lux-input"
placeholder="Email Address"
required>

</div>

<div class="lux-group">

<input type="password"
name="password"
id="password"
class="lux-input"
placeholder="Password"
required
onkeyup="strengthCheck()">

<span class="toggle-pass" onclick="togglePass()">👁</span>

<div id="strength" class="strength"></div>

</div>

<button class="lux-btn">
Login Securely
</button>

</form>

<div class="lux-footer">
No account?
<a href="register.php">Create Account</a>
</div>

</div>
</div>
</div>

<script>

function togglePass()
{
let p=document.getElementById("password");

p.type=(p.type==="password")?"text":"password";
}

function strengthCheck()
{
let pass=document.getElementById("password").value;
let bar=document.getElementById("strength");

let s=0;

if(pass.length>6)s+=25;
if(pass.match(/[A-Z]/))s+=25;
if(pass.match(/[0-9]/))s+=25;
if(pass.match(/[^A-Za-z0-9]/))s+=25;

bar.style.width=s+"%";

if(s<=25)bar.style.background="red";
else if(s<=50)bar.style.background="orange";
else if(s<=75)bar.style.background="yellow";
else bar.style.background="lime";
}

</script>

<?php include("../includes/footer.php"); ?>