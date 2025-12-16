<?php
	$conn = mysqli_connect('localhost', 'selimdem_goagame', 'selimdem_goagame', 'selimdem_goagame');
	
	if (!$conn) {
		echo "Error: " . mysqli_connect_error();
		exit();
	}
	
	date_default_timezone_set("Asia/Kolkata"); 
?>