$(document).ready(function(){
    
    (function($) {
        "use strict";

    
    jQuery.validator.addMethod('answercheck', function (value, element) {
        return this.optional(element) || /^\bcat\b$/.test(value)
    }, "type the correct answer -_-");

    // validate contactForm form
    $(function() {
        $('#contactForm').validate({
            rules: {
                name: {
                    required: true,
                    minlength: 2
                },
                subject: {
                    required: true,
                    minlength: 4
                },
                number: {
                    required: true,
                    minlength: 5
                },
                email: {
                    required: true,
                    email: true
                },
                message: {
                    required: true,
                    minlength: 20
                }
            },
            messages: {
                name: {
                    required: "  <span class='error-text'><i class='lnr lnr-cross-circle'></i>&nbsp;Please Enter Name.</span>",
                    minlength: " <span class='error-text1'><i class='lnr lnr-warning'></i>&nbsp;your name must consist of at least 2 characters.</span>"
                },
                subject: {
                    required: " <span class='error-text'><i class='lnr lnr-cross-circle'></i>&nbsp;Please Enter Subject.</span>",
                    minlength: "<span class='error-text1'><i class='lnr lnr-warning'></i>&nbsp;your subject must consist of at least 4 characters.</span>"
                },
                number: {
                    required: " <span class='error-text'><i class='lnr lnr-cross-circle'></i>&nbsp;Please Enter Number.</span>",
                    minlength: "<span class='error-text1'><i class='lnr lnr-warning'></i>&nbsp;your Number must consist of at least 5 characters.</span>"
                },
                email: {
                    required: " <span class='error-text'><i class='lnr lnr-cross-circle'></i>&nbsp;Please Enter Email.</span>",
                    email:" <span class='error-text'><i class='lnr lnr-cross-circle'></i>&nbsp;Please Enter Valid Email Address.</span>"

                },
                message: {
                    required: " <span class='error-text'><i class='lnr lnr-cross-circle'></i>&nbsp;Please Enter Message.</span>",
                    minlength: "<span class='error-text1'><i class='lnr lnr-warning'></i>&nbsp;thats all? really?.</span>"
                }
            },
            submitHandler: function(form) {
                $(form).ajaxSubmit({
                    type:"POST",
                    data: $(form).serialize(),
                    url:"contact_process.php",
                    success: function() {
                        $('#contactForm :input').attr('disabled', 'disabled');
                        $('#contactForm').fadeTo( "slow", 1, function() {
                            $(this).find(':input').attr('disabled', 'disabled');
                            $(this).find('label').css('cursor','default');
                            $('#success').fadeIn()
                            $('.modal').modal('hide');
		                	$('#success').modal('show');
                        })
                    },
                    error: function() {
                        $('#contactForm').fadeTo( "slow", 1, function() {
                            $('#error').fadeIn()
                            $('.modal').modal('hide');
		                	$('#error').modal('show');
                        })
                    }
                })
            }
        })
    })
        
 })(jQuery)
})
$(document).ready(function(){
    
    (function($) {
        "use strict";

    
    jQuery.validator.addMethod('answercheck', function (value, element) {
        return this.optional(element) || /^\bcat\b$/.test(value)
    }, "type the correct answer -_-");

    // validate contactForm form
    $(function() {
        $('#contactForm2').validate({
            rules: {
                name: {
                    required: true,
                    minlength: 2
                },
                subject: {
                    required: true,
                    minlength: 4
                },
                number: {
                    required: true,
                    minlength: 5
                },
                email: {
                    required: true,
                    email: true
                },
                file: {
                    required: true,
                    
                },
                message: {
                    required: true,
                    minlength: 20
                }
            },
            messages: {
                name: {
                    required: "  <span class='error-text'><i class='lnr lnr-cross-circle'></i>&nbsp;Please Enter Name.</span>",
                    minlength: " <span class='error-text1'><i class='lnr lnr-warning'></i>&nbsp;your name must consist of at least 2 characters.</span>"
                },
                subject: {
                    required: " <span class='error-text'><i class='lnr lnr-cross-circle'></i>&nbsp;Please Enter Subject.</span>",
                    minlength: "<span class='error-text1'><i class='lnr lnr-warning'></i>&nbsp;your subject must consist of at least 4 characters.</span>"
                },
                number: {
                    required: " <span class='error-text'><i class='lnr lnr-cross-circle'></i>&nbsp;Please Enter Number.</span>",
                    minlength: "<span class='error-text1'><i class='lnr lnr-warning'></i>&nbsp;your Number must consist of at least 5 characters.</span>"
                },
                email: {
                    required: " <span class='error-text'><i class='lnr lnr-cross-circle'></i>&nbsp;Please Enter Email.</span>",
                    email:" <span class='error-text'><i class='lnr lnr-cross-circle'></i>&nbsp;Please Enter Valid Email Address.</span>"

                },
                file: {
                    required: " <span class='error-text'><i class='lnr lnr-cross-circle'></i>&nbsp;Please Enter CV/Resume.</span>",
                  

                },
                message: {
                    required: " <span class='error-text'><i class='lnr lnr-cross-circle'></i>&nbsp;Please Enter Message.</span>",
                    minlength: "<span class='error-text1'><i class='lnr lnr-warning'></i>&nbsp;thats all? really?.</span>"
                }
            },
            submitHandler: function(form) {
                $(form).ajaxSubmit({
                    type:"POST",
                    data: $(form).serialize(),
                    url:"contact_process.php",
                    success: function() {
                        $('#contactForm2 :input').attr('disabled', 'disabled');
                        $('#contactForm2').fadeTo( "slow", 1, function() {
                            $(this).find(':input').attr('disabled', 'disabled');
                            $(this).find('label').css('cursor','default');
                            $('#success').fadeIn()
                            $('.modal').modal('hide');
		                	$('#success').modal('show');
                        })
                    },
                    error: function() {
                        $('#contactForm2').fadeTo( "slow", 1, function() {
                            $('#error').fadeIn()
                            $('.modal').modal('hide');
		                	$('#error').modal('show');
                        })
                    }
                })
            }
        })
    })
        
 })(jQuery)
})