
        
        var display;
        
        const digitalClock = document.getElementById('digital-clock');
        const dateContainer = document.getElementById('date-container');
        const messageBox = document.getElementById('message-box');

        
        function showtime() {
            const datetime = new Date();
            const time = datetime.toLocaleTimeString();
            const dateOptions = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            const date = datetime.toLocaleDateString('en-US', dateOptions);

            digitalClock.innerText = time;
            dateContainer.innerText = date;
        }

       
         function start() {
           
            if (!display) {
                showtime();
                display = setInterval(showtime, 1000);
                messageBox.innerText = 'Clock started';
                messageBox.classList.add('show');
                setTimeout(() => {
                    messageBox.innerText = '';
                    messageBox.classList.remove('show');
                }, 2000);
            }
        }
        function stop() {
            clearInterval(display);
            display = null; 
            messageBox.innerText = 'Clock stopped';
            messageBox.classList.add('show');
        }

        window.onload = function() {
            const startBtn = document.getElementById('start-btn');
            const stopBtn = document.getElementById('stop-btn');
            startBtn.addEventListener('click', start);
            stopBtn.addEventListener('click', stop);
            start();
        };
