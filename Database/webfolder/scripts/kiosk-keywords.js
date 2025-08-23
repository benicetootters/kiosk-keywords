/**
 * This javascript library requires jQuery. It queries the Getty's AAT vocabularies' 
 * http://vocabsservices.getty.edu/AATService.asmx AATGetTermMatch Web Service to provide preferred terms based on
 * user input. E.g., child->children; 
 */


$(document).ready( function() {
		
	/**
	 * Triggers the submit event if Enter is pressed on keyboard 
	 *
	 */	
	$('#sget').keypress(function(event) {
		if (event.keyCode == 13 || event.which == 13) {
			$("#cget").click();
		}
	});
			

	/**
	 * Makes call to AATGetTermMatch web service with keyword supplied by the user. The service returns the 
	 * preferred subject terms and displays them for the user to choose from. 
	 */		
	$("#cget").click( function() {
			
		$("#loading").html("loading matching AAT keywords");
		$("#gres").html("");
			
		var s = $("#sget").val();
		if(s.length > 2) {
			$.post( "http://vocabsservices.getty.edu/AATService.asmx/AATGetTermMatch", { term: s, logop: "", notes: "" })
				.done(function( data ) {
			 		var subjects = $(data).find("Subject");
					var atts = "";
					// iterate through subject nodes and add to choice display
					$(subjects).each( function() {
						var pref = $(this).find("Preferred_Term");
						if(null != pref) {
							var term = $($(pref)[0]).text();
							var sid = $($($(this).find("Subject_ID"))[0]).text();
							atts += "<li><span class=\"choo\" data=\""+sid+"\">"+term+"</span></li>";
						}
					});
							
					$("#gres").html("<ul>"+atts+"</ul>");
							
					$("#loading").html("");

					// enable the submission method for storing keywords
					$("span.choo").click( function() {
						var d= $(this).attr("data");
						var t= $(this).html();
								
						// ignore duplicates
						if(! $("#entered").html().includes(t) ) {
							// apend selections to the display
							if($("#entered").html().length < 1) {
								$("#entered").html(t);
							} else {
								$("#entered").html( $("#entered").html()+", "+t);
							}
									
							// the PHP file for storing keywords
							$.post( "/php/save-keywords.php", 
									{oid: "<!--#4Dtext [Objects_1]_objects_1_id-->",an: "<!--#4Dtext [Objects_1]Disp_Access_No-->", term: t, sid: d});
									
	
							// clear last entry from search
							$("#sget").val("");
							$("#sget").focus();
								
						}
							
					});

				});
						
				
			}
			
	});

						
});
