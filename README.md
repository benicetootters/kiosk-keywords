# kiosk-keywords
Allows for the storing of user-suggested keywords from an EmbARK kiosk using Javascript on the kiosk frontend and a 
simple PHP script for storing user suggestions to a CSV file and optionally sending as an email.

## Installation
The file structure in this project follows the default structure used in the EmbARK kiosk set ups. The info.htm file
under the Templates/objects_1 folder structure should resemble what you already have. Simply look for the areas that have the 
keyword-suggestion comments and place those areas in your own info.htm page in a similar location:

```
<!-- kiosk keywords insert begin -->
    <script type="text/javascript" src="/scripts/kiosk-keywords.js"></script>
    <link href="/css/kiosk-keywords.css" rel="stylesheet" />
<!-- kiosk keywords insert end -->
```

and 

```
<!-- begin  insert kiosk-keywords -->
<div id="crat">
	<p><strong>Recommend keywords</strong></p>
	
		<p>Help us make our collections more accessible by providing keywords to describe this artwork. This uses the 
		<a target="att" href="https://www.getty.edu/research/tools/vocabularies/aat/">Getty Art &amp; Architecture Thesaurus</a> to
		provide consistent keywords. Enter a keyword in the field below and you will be prompted with a list of possible matching AAT preferred terms. </p>
		
		<div id="entered" style="text-align:right;font-style:italic"></div>
		<input type="text" id="sget" autocomplete="off" />
		<input type="button" value="Check" id="cget" />  
		
		<div id="loading">&nbsp;</div>

		<div id="gres">
			&nbsp;
		</div>

</div>
<!-- end  insert kiosk-keywords -->
```

Add the kiosk-keywords.js file to the scripts location on the kiosk (default is Database/webfolder/scripts) and the kiosk-keywords.css 
file to the css location (default is Database/webfolder/css).

Lastly, you will need to set up a place to operate your PHP file: save-keywords.php

This could be configured on your kiosk or it could be a PHP file on a separate server. Wherever the PHP is located, the 
kiosk-keywords.js file needs to point to that. You can overwrite the default setting by updating the location set here

```
// the PHP file for storing keywords
	$.post( "/php/save-keywords.php", 
		{oid: "<!--#4Dtext [Objects_1]_objects_1_id-->",an: "<!--#4Dtext [Objects_1]Disp_Access_No-->", term: t, sid: d});
```

to your own configuration.

