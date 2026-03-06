<?php include("../includes/header.php"); ?>

<style>

.auth-container{
max-width:450px;
margin:120px auto;
background:linear-gradient(145deg,#020617,#04122b);
padding:40px;
border-radius:20px;
box-shadow:0 0 40px rgba(255,215,0,0.3);
}

.auth-title{
color:gold;
font-size:28px;
margin-bottom:25px;
text-align:center;
}

.auth-input{
width:100%;
padding:14px;
margin-bottom:15px;
border-radius:10px;
border:1px solid rgba(255,215,0,0.3);
background:#020617;
color:white;
}

.auth-btn{
width:100%;
padding:14px;
background:gold;
border:none;
border-radius:30px;
font-weight:bold;
cursor:pointer;
}

#strengthBar{
height:6px;
width:0%;
border-radius:10px;
margin-bottom:10px;
}

</style>

<div class="auth-container">

<div class="auth-title">Create Account</div>

<form action="register_process.php" method="POST">

<input type="text" name="name" placeholder="Full Name" class="auth-input" required>

<input type="email" name="email" placeholder="Email" class="auth-input" required>

<input type="text" name="phone" placeholder="Phone" class="auth-input" required>

<div style="position:relative">

<input type="password" name="password" id="password"
placeholder="Password"
class="auth-input"
onkeyup="checkStrength()"
required>

<span onclick="togglePassword()"
style="position:absolute;right:15px;top:12px;cursor:pointer;">👁</span>

</div>

<div id="strengthBar"></div>

<button class="auth-btn">Register</button>

</form>

</div>

<script>

function togglePassword()
{
let p=document.getElementById("password");
p.type=(p.type==="password")?"text":"password";
}

function checkStrength()
{
let pass=document.getElementById("password").value;
let bar=document.getElementById("strengthBar");

let strength=0;

if(pass.length>6) strength+=25;
if(pass.match(/[A-Z]/)) strength+=25;
if(pass.match(/[0-9]/)) strength+=25;
if(pass.match(/[^A-Za-z0-9]/)) strength+=25;

bar.style.width=strength+"%";

if(strength<=25) bar.style.background="red";
else if(strength<=50) bar.style.background="orange";
else if(strength<=75) bar.style.background="yellow";
else bar.style.background="lime";

}

</script>

<?php include("../includes/footer.php"); ?>