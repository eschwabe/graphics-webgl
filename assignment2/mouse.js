"use strict";

var canvas;
var gl;
var color = vec4(0.0, 0.0, 0.0, 1.0);
var colors = [];
var points = [];
var points_index = 0;
var redraw = false;

// Initialize window
window.onload = function init() {

  canvas = document.getElementById("gl-canvas");

  gl = WebGLUtils.setupWebGL(canvas);
  if (!gl) {
    alert("WebGL is not available");
  }

  gl.viewport(0, 0, canvas.width, canvas.height);
  gl.clearColor(1.0, 1.0, 1.0, 1.0);

  //  Load shaders and initialize attribute buffers
  var program = initShaders(gl, "vertex-shader", "fragment-shader");
  gl.useProgram(program);

  var vBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vBuffer);

  var vPosition = gl.getAttribLocation(program, "vPosition");
  gl.vertexAttribPointer(vPosition, 2, gl.FLOAT, false, 0, 0);
  gl.enableVertexAttribArray(vPosition);

  var cBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, cBuffer);

  var vColor = gl.getAttribLocation(program, "vColor");
  gl.vertexAttribPointer(vColor, 4, gl.FLOAT, false, 0, 0);
  gl.enableVertexAttribArray(vColor);

  lineWidthUpdate();
  colorUpdate();
  render();

  // Handle pointerdown event (mouse, touch or pen)
  canvas.addEventListener("pointerdown", function(event) {
    // Start new line segment
    if (!redraw && event.isPrimary) {
      // Keep receiving events if the pointer leaves the canvas
      canvas.setPointerCapture(event.pointerId);
      points.push(computePoint(event, canvas));
      colors.push(color);
      redraw = true;
    }
  });

  // Handle pointerup and pointercancel events
  function endLine(event) {
    // End line segment
    if (redraw && event.isPrimary) {
      points.push(points[points.length-1]);
      colors.push(color);
      redraw = false;
    }
  }
  canvas.addEventListener("pointerup", endLine);
  canvas.addEventListener("pointercancel", endLine);

  // Handle pointermove event
  canvas.addEventListener("pointermove", function(event) {
    if (redraw && event.isPrimary) {
      // Compute and store new vertex
      points.push(computePoint(event, canvas));
      points.push(computePoint(event, canvas));
      gl.bindBuffer(gl.ARRAY_BUFFER, vBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, flatten(points), gl.STATIC_DRAW);
      points_index = points.length-1;

      // Store vertex color
      colors.push(color);
      colors.push(color);
      gl.bindBuffer(gl.ARRAY_BUFFER, cBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, flatten(colors), gl.STATIC_DRAW);
    }
  });

  // Handle color input event
  document.getElementById("range-red").onchange = colorUpdate;
  document.getElementById("range-green").onchange = colorUpdate;
  document.getElementById("range-blue").onchange = colorUpdate;
  document.getElementById("range-blue").onchange = colorUpdate;
  document.getElementById("line-size").onchange = lineWidthUpdate;
}

// Compute pointer location from event, in clip coordinates. The canvas can be
// displayed at a different size than its drawing buffer.
function computePoint(event, canvas) {
  var rect = canvas.getBoundingClientRect();
  var x = 2 * (event.clientX - rect.left) / rect.width - 1;
  var y = 1 - 2 * (event.clientY - rect.top) / rect.height;
  return vec2(x,y);
}

// Update line width
function lineWidthUpdate() {
  var selectLine = document.getElementById("line-size");
  gl.lineWidth(selectLine.options[selectLine.selectedIndex].value);
}

// Render
function render() {
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.drawArrays(gl.LINES, 0, points_index);
  window.requestAnimFrame(render);
}

// Clear screen
function clearScreen() {
  points = [];
  colors = [];
  points_index = 0;
}

// Update selected color
function colorUpdate() {
  var red = document.getElementById("range-red").value;
  var green = document.getElementById("range-green").value;
  var blue = document.getElementById("range-blue").value;
  var colorbox = document.getElementById("color-box");
  color = vec4(red/255.0, green/255.0, blue/255.0, 1.0);
  colorbox.style.backgroundColor = "rgb("+red+","+green+","+blue+")";
}
