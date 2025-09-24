Situation	                                        this preserved?    	  Need .bind()?	           Why

Method called with obj.method()	                        ✅ Yes             	❌ No	    this is set automatically

Method used as callback (setTimeout, event listener)	❌ No	            ✅ Yes       Callback loses this

Method assigned to a variable	                        ❌ No	            ✅ Yes      	this is lost when detached

Used in array methods (map, forEach)                 	❌ No	            ✅ Yes    	Callback not bound

Arrow function used	                                    ✅ Yes (lexical)  	❌ No	    Arrow inherits this

Constructor or class method directly called          	✅ Yes	            ❌ No	    this refers to instance
