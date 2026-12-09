import { defineConfig } from 'vite';
import { pathToFileURL } from 'node:url';
import { isDeepStrictEqual } from 'node:util';

// Hikâye verisi (src/stories, birkaç MB): derlemede büyük nesne değişmezleri JSON.parse("...") biçimine çevrilir.
// V8 JSON'u aynı veriyi JS nesnesi olarak ayrıştırmaktan belirgin biçimde hızlı okur; açılışta ana iş parçacığı daha
// kısa süre kilitlenir. Kaynak dosyalara dokunulmaz; dönüşüm yalnızca değeri birebir JSON'a dönüşen dışa aktarımlara
// uygulanır (değer Node'da yüklenip karşılaştırılır), dönüşmeyen olduğu gibi kalır.
function hikayeJson() {
  return {
    name: 'hikaye-json',
    apply: 'build',
    async transform(code, id) {
      if (!/[\\/]src[\\/]stories[\\/][^\\/]+[\\/][^\\/]+\.js$/.test(id)) return null;
      let mod;
      try { mod = await import(pathToFileURL(id).href + '?json=' + Date.now()); } catch (e) { return null; }
      const ast = this.parse(code), degisim = [];
      for (const n of ast.body) {
        if (n.type !== 'ExportNamedDeclaration' || !n.declaration || n.declaration.type !== 'VariableDeclaration') continue;
        for (const d of n.declaration.declarations) {
          if (!d.init || d.id.type !== 'Identifier' || (d.init.type !== 'ObjectExpression' && d.init.type !== 'ArrayExpression')) continue;
          const v = mod[d.id.name], parca = code.slice(d.init.start, d.init.end);
          if (!/^[{[]/.test(parca) || !/[}\]]$/.test(parca)) continue;              // konumlar beklenmedikse dokunma
          let json; try { json = JSON.stringify(v); } catch (e) { continue; }
          if (!json || json.length < 4096 || !isDeepStrictEqual(JSON.parse(json), v)) continue;
          degisim.push([d.init.start, d.init.end, 'JSON.parse(' + JSON.stringify(json) + ')']);
        }
      }
      if (!degisim.length) return null;
      let out = code;
      for (const [a, b, t] of degisim.sort((x, y) => y[0] - x[0])) out = out.slice(0, a) + t + out.slice(b);
      return { code: out, map: null };
    }
  };
}

// 3D insanlar (public/insan) ve geç yüklenen mekânlar ayrı dosyalardır; dist/ bir web sunucusundan açılmalıdır
// (npm run preview ya da GitHub Pages). base './' sayesinde alt klasörde de çalışır.
// Parçalar: three.js ve hikâye verisi ayrı dosyalardır (paralel iner, uygulama kodu değişince önbellekte kalır).
export default defineConfig({
  base: './',
  plugins: [hikayeJson()],
  build: {
    target: 'es2019', chunkSizeWarningLimit: 6000,
    rolldownOptions: { output: { codeSplitting: { groups: [
      { name: 'hikayeler', test: /[\\/]src[\\/]stories[\\/]/ },
      { name: 'three', test: /[\\/]node_modules[\\/]three[\\/]/ }
    ] } } }
  }
});
