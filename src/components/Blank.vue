<template>
  <div class="card-element-wrapper" id="output">
    <div class="card-element-header">
      <h2>Traducir C A GoScript</h2>
    </div>
    <div class="card-element-content" id="cardContent">
      <p htmlFor="inputAutom">
        Ingresa tu codigo en C para traducir, de otro modo usa la tarjeta
        derecha
      </p>
      <div>
        <input type="file" />
      </div>
      <div class="input-container" id="inputContainer">
        <pre class="code-lines-counter"></pre>
        <textarea id="inputText" spellCheck="false"></textarea>
      </div>
      <button id="compile">Traducir</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import "@/styles.css";
</script>
