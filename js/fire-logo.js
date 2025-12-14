// Fire Burning Logo Animation with WebGL
(function() {
    const canvasEl = document.querySelector("#fire-overlay");
    if (!canvasEl) return;

    const devicePixelRatio = Math.min(window.devicePixelRatio, 2);

    let startTime = performance.now();
    let animationProgress = 0.3;

    let uniforms;
    let textTexture;

    const textCanvas = document.createElement("canvas");
    const textCtx = textCanvas.getContext("2d");

    function createTextTexture(gl) {
        textCanvas.width = 2048;
        textCanvas.height = 1024;

        // White background
        textCtx.fillStyle = "white";
        textCtx.fillRect(0, 0, textCanvas.width, textCanvas.height);

        // Try to load local logo, fallback to text
        const logoImg = new Image();
        logoImg.crossOrigin = "anonymous";
        
        // Check if logo exists in images folder
        logoImg.onerror = function() {
            // Fallback: Draw white text "AJ HUMAN AI"
            textCtx.fillStyle = "white";
            textCtx.fillRect(0, 0, textCanvas.width, textCanvas.height);
            
            textCtx.fillStyle = "black";
            textCtx.font = "bold 280px Montserrat, Arial, sans-serif";
            textCtx.textAlign = "center";
            textCtx.textBaseline = "middle";
            textCtx.fillText("AJ HUMAN AI", textCanvas.width / 2, textCanvas.height / 2);
            
            updateTexture(gl);
        };
        
        logoImg.onload = function() {
            // Clear with white background
            textCtx.fillStyle = "white";
            textCtx.fillRect(0, 0, textCanvas.width, textCanvas.height);
            
            // Calculate dimensions to fit logo centered
            const maxWidth = textCanvas.width * 0.8;
            const maxHeight = textCanvas.height * 0.8;
            let drawWidth = logoImg.width;
            let drawHeight = logoImg.height;
            
            // Scale to fit
            const scale = Math.min(maxWidth / drawWidth, maxHeight / drawHeight);
            drawWidth *= scale;
            drawHeight *= scale;
            
            const x = (textCanvas.width - drawWidth) / 2;
            const y = (textCanvas.height - drawHeight) / 2;
            
            // Draw logo
            textCtx.drawImage(logoImg, x, y, drawWidth, drawHeight);
            
            // Convert to white logo on black background for fire effect
            const imageData = textCtx.getImageData(0, 0, textCanvas.width, textCanvas.height);
            const data = imageData.data;
            
            // Invert colors for fire effect (logo should be black on white)
            for (let i = 0; i < data.length; i += 4) {
                const brightness = (data[i] + data[i + 1] + data[i + 2]) / 3;
                if (brightness < 128) {
                    // Dark pixels become black (will burn)
                    data[i] = 0;
                    data[i + 1] = 0;
                    data[i + 2] = 0;
                } else {
                    // Light pixels become white (background)
                    data[i] = 255;
                    data[i + 1] = 255;
                    data[i + 2] = 255;
                }
            }
            
            textCtx.putImageData(imageData, 0, 0);
            updateTexture(gl);
        };
        
        // Try multiple logo paths
        logoImg.src = "images/logo.png";
        
        // Immediate texture creation with text (will be replaced if logo loads)
        textCtx.fillStyle = "white";
        textCtx.fillRect(0, 0, textCanvas.width, textCanvas.height);
        textCtx.fillStyle = "black";
        textCtx.font = "bold 280px Montserrat, Arial, sans-serif";
        textCtx.textAlign = "center";
        textCtx.textBaseline = "middle";
        textCtx.fillText("AJ HUMAN AI", textCanvas.width / 2, textCanvas.height / 2);
        
        updateTexture(gl);
    }

    function updateTexture(gl) {
        if (!textTexture) {
            textTexture = gl.createTexture();
        }
        gl.bindTexture(gl.TEXTURE_2D, textTexture);
        gl.texImage2D(
            gl.TEXTURE_2D,
            0,
            gl.RGBA,
            gl.RGBA,
            gl.UNSIGNED_BYTE,
            textCanvas
        );
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);

        gl.clearColor(1.0, 1.0, 1.0, 1.0);
        gl.clear(gl.COLOR_BUFFER_BIT);
    }

    function initShader() {
        const vsSource = document.getElementById("vertShader").innerHTML;
        const fsSource = document.getElementById("fragShader").innerHTML;

        const gl = canvasEl.getContext("webgl") || canvasEl.getContext("experimental-webgl");

        if (!gl) {
            console.warn("WebGL is not supported by your browser.");
            canvasEl.style.display = "none";
            return null;
        }

        function createShader(gl, sourceCode, type) {
            const shader = gl.createShader(type);
            gl.shaderSource(shader, sourceCode);
            gl.compileShader(shader);

            if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
                console.error(
                    "An error occurred compiling the shaders: " +
                    gl.getShaderInfoLog(shader)
                );
                gl.deleteShader(shader);
                return null;
            }

            return shader;
        }

        const vertexShader = createShader(gl, vsSource, gl.VERTEX_SHADER);
        const fragmentShader = createShader(gl, fsSource, gl.FRAGMENT_SHADER);

        function createShaderProgram(gl, vertexShader, fragmentShader) {
            const program = gl.createProgram();
            gl.attachShader(program, vertexShader);
            gl.attachShader(program, fragmentShader);
            gl.linkProgram(program);

            if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
                console.error(
                    "Unable to initialize the shader program: " +
                    gl.getProgramInfoLog(program)
                );
                return null;
            }

            return program;
        }

        const shaderProgram = createShaderProgram(gl, vertexShader, fragmentShader);
        uniforms = getUniforms(shaderProgram);

        function getUniforms(program) {
            const uniforms = {};
            const uniformCount = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
            for (let i = 0; i < uniformCount; i++) {
                const uniformName = gl.getActiveUniform(program, i).name;
                uniforms[uniformName] = gl.getUniformLocation(program, uniformName);
            }
            return uniforms;
        }

        const vertices = new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]);

        const vertexBuffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
        gl.bufferData(gl.ARRAY_BUFFER, vertices, gl.STATIC_DRAW);

        gl.useProgram(shaderProgram);

        const positionLocation = gl.getAttribLocation(shaderProgram, "a_position");
        gl.enableVertexAttribArray(positionLocation);

        gl.bindBuffer(gl.ARRAY_BUFFER, vertexBuffer);
        gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

        createTextTexture(gl);
        return gl;
    }

    const gl = initShader();
    if (!gl) return;

    function render() {
        const currentTime = performance.now();
        const elapsed = (currentTime - startTime) / 8000; // 8 seconds burn duration

        if (elapsed <= 1) {
            animationProgress = 0.3 + 0.7 * easeInOut(elapsed);
        } else {
            // Animation complete - hide canvas
            canvasEl.style.opacity = "0";
            setTimeout(() => {
                canvasEl.style.display = "none";
            }, 500);
            return;
        }

        gl.uniform1f(uniforms.u_time, currentTime);
        gl.uniform1f(uniforms.u_progress, animationProgress);

        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textTexture);
        gl.uniform1i(uniforms.u_text, 0);

        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        requestAnimationFrame(render);
    }

    function easeInOut(t) {
        return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    }

    function resizeCanvas() {
        canvasEl.width = window.innerWidth * devicePixelRatio;
        canvasEl.height = window.innerHeight * devicePixelRatio;
        gl.viewport(0, 0, canvasEl.width, canvasEl.height);
        gl.uniform2f(uniforms.u_resolution, canvasEl.width, canvasEl.height);
    }

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    
    // Add fade transition for smooth disappear
    canvasEl.style.transition = "opacity 0.5s ease-out";
    
    render();
})();
