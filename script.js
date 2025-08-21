// import * as pdfjsLib from './pdf.mjs';

// const fileInput = document.getElementById('fileInput');
// const canvas = document.getElementById('pdf-canvas');
// const canvasContainer = document.getElementById('canvasContainer'); // container from CSS above
// const ctx = canvas.getContext('2d');

// const prevPageBtn = document.getElementById('prevPage');
// const nextPageBtn = document.getElementById('nextPage');
// const pageInfo = document.getElementById('pageInfo');
// const zoomInBtn = document.getElementById('zoomIn');
// const zoomOutBtn = document.getElementById('zoomOut');

// pdfjsLib.GlobalWorkerOptions.workerSrc = './pdf.worker.mjs';

// let pdfDoc = null;
// let currentPage = 1;
// let scale = 1.2;
// const MIN_SCALE = 0.3;
// const MAX_SCALE = 4.0;

// fileInput.addEventListener('change', async (event) => {
//   const file = event.target.files[0];
//   if (!file) return;

//   const reader = new FileReader();
//   reader.onload = async function () {
//     try {
//       const typedarray = new Uint8Array(this.result);
//       pdfDoc = await pdfjsLib.getDocument(typedarray).promise;
//       currentPage = 1;

//       // Optionally compute an initial fit-to-container scale:
//       const firstPage = await pdfDoc.getPage(1);
//       const vp1 = firstPage.getViewport({ scale: 1 });
//       // choose initial scale to fit container width if it fits better:
//       const containerWidth = Math.max(600, Math.min(window.innerWidth * 0.9, 1200));
//       const fitScale = Math.min(2.0, containerWidth / vp1.width);
//       // start with fitScale if it's smaller than default, else keep default
//       scale = Math.min(Math.max(fitScale, 0.6), 1.6);

//       await renderPage(currentPage);
//       updateControls();
//     } catch (err) {
//       console.error('Error loading PDF:', err);
//     }
//   };
//   reader.readAsArrayBuffer(file);
// });

// async function renderPage(pageNum) {
//   if (!pdfDoc) return;
//   try {
//     const page = await pdfDoc.getPage(pageNum);
//     const viewport = page.getViewport({ scale });

//     // Set canvas pixel buffer to viewport size (this changes the resolution)
//     canvas.width = Math.floor(viewport.width);
//     canvas.height = Math.floor(viewport.height);

//     // Make sure canvas displays at its native size (CSS rules above)
//     canvas.style.width = `${canvas.width}px`;
//     canvas.style.height = `${canvas.height}px`;

//     // Clear
//     ctx.clearRect(0, 0, canvas.width, canvas.height);

//     // Save, apply rotation & margin shifts, then render
//     ctx.save();

//     // ±2° rotation
//     const angle = (Math.random() * 4 - 2) * Math.PI / 180;
//     ctx.translate(canvas.width / 2, canvas.height / 2);
//     ctx.rotate(angle);
//     ctx.translate(-canvas.width / 2, -canvas.height / 2);

//     // Margin shifts (±12 px)
//     const marginShiftX = (Math.random() - 0.5) * 24; // -12..+12
//     const marginShiftY = (Math.random() - 0.5) * 24;
//     ctx.translate(marginShiftX, marginShiftY);

//     // Render the page into the transformed context
//     await page.render({ canvasContext: ctx, viewport }).promise;

//     ctx.restore();

//     // Random colored dots (subtle)
//     drawColoredDots(ctx, canvas.width, canvas.height);

//     // Fake page number / revision
//     ctx.globalAlpha = 0.28;
//     ctx.fillStyle = 'rgba(40,40,40,0.6)';
//     ctx.font = '14px Arial';
//     ctx.textAlign = 'right';
//     ctx.fillText(`Page ${Math.floor(Math.random() * 9) + 1}`, canvas.width - 18, canvas.height - 12);
//     ctx.globalAlpha = 1;

//     // Optional faint noise overlay
//     addOverlay(ctx, canvas.width, canvas.height);

//     pageInfo.textContent = `Page ${pageNum} / ${pdfDoc.numPages}  ·  Zoom: ${Math.round(scale * 100)}%`;
//     updateControls();
//   } catch (err) {
//     console.error('renderPage error:', err);
//   }
// }

// function updateControls() {
//   prevPageBtn.disabled = !pdfDoc || currentPage <= 1;
//   nextPageBtn.disabled = !pdfDoc || currentPage >= (pdfDoc ? pdfDoc.numPages : 1);
//   // keep zoom buttons enabled but clamp scale in event handlers
// }

// // navigation
// prevPageBtn.addEventListener('click', async () => {
//   if (!pdfDoc || currentPage <= 1) return;
//   currentPage--;
//   await renderPage(currentPage);
// });
// nextPageBtn.addEventListener('click', async () => {
//   if (!pdfDoc || currentPage >= pdfDoc.numPages) return;
//   currentPage++;
//   await renderPage(currentPage);
// });

// // zoom handlers — change the scale factor then re-render
// zoomInBtn.addEventListener('click', async () => {
//   scale = Math.min(MAX_SCALE, +(scale * 1.15).toFixed(3));
//   await renderPage(currentPage);
// });
// zoomOutBtn.addEventListener('click', async () => {
//   scale = Math.max(MIN_SCALE, +(scale / 1.15).toFixed(3));
//   await renderPage(currentPage);
// });

// // small helpers
// // function drawColoredDots(ctx, width, height) {
// //   const numDots = Math.floor(Math.random() * 10) + 6;
// //   ctx.save();
// //   ctx.globalAlpha = 0.36;
// //   for (let i = 0; i < numDots; i++) {
// //     const r = Math.random() * 2 + 0.8;
// //     const x = Math.random() * width;
// //     const y = Math.random() * height;
// //     ctx.beginPath();
// //     ctx.fillStyle = `rgba(${Math.floor(Math.random()*220)},${Math.floor(Math.random()*220)},${Math.floor(Math.random()*220)},0.6)`;
// //     ctx.arc(x, y, r, 0, Math.PI * 2);
// //     ctx.fill();
// //   }
// //   ctx.restore();
// // }
// function drawColoredDots(ctx, w, h) {
//   const dotCount = 6; // fewer dots for subtle effect
//   for (let i = 0; i < dotCount; i++) {
//     ctx.beginPath();
//     const x = Math.random() * w;
//     const y = Math.random() * h;
//     const radius = Math.random() * 4 + 3; // 3–7px radius
//     const opacity = (Math.random() * 0.1 + 0.6).toFixed(2); // 0.6–0.7 opacity
//     ctx.fillStyle = `rgba(${Math.floor(Math.random() * 255)}, 
//                            ${Math.floor(Math.random() * 255)}, 
//                            ${Math.floor(Math.random() * 255)}, 
//                            ${opacity})`;
//     ctx.arc(x, y, radius, 0, Math.PI * 2);
//     ctx.fill();
//   }
// }



// function addOverlay(ctx, width, height) {
//   ctx.save();
//   ctx.globalAlpha = 0.06;
//   for (let i = 0; i < 28; i++) {
//     ctx.beginPath();
//     const x = Math.random() * width;
//     const y = Math.random() * height;
//     ctx.arc(x, y, Math.random() * 4 + 0.5, 0, Math.PI * 2);
//     ctx.fillStyle = `hsl(${Math.random()*360},60%,70%)`;
//     ctx.fill();
//   }
//   ctx.restore();
// }

// // keep behavior consistent if user resizes window — do not auto-rescale page,
// // but you can re-render if you want:
// window.addEventListener('resize', () => {
//   // optional: re-render current page to adjust CSS display size
//   // renderPage(currentPage);
// });
