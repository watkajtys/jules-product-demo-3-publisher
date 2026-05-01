import http from "http";
import fs from "fs";
import path from "path";

import { createServer as createViteServer, ViteDevServer } from "vite";

function validateArticle(data: any): string[] {
  const errors: string[] = [];
  const requiredFields = ['title', 'excerpt', 'category', 'image', 'imageAlt', 'readTime', 'content'];
  
  requiredFields.forEach(field => {
    if (!data[field] || typeof data[field] !== 'string' || data[field].trim() === '') {
      errors.push(`${field} is required and must be a non-empty string`);
    }
  });
  
  return errors;
}

const articles = [
  {
    id: 'shared-garden',
    title: 'The Quiet Revolution of the Shared Garden',
    excerpt: 'How urban soil is fostering connection, resilience, and a renewed sense of belonging in the heart of our cities.',
    category: 'COMMUNITY ROOTS',
    icon: 'sunny',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBFxmMFW7qkoYLN2aDvq4-yByba-yHTqRncurGkRR6Ybh1VoiurWc7XZH03XYqZvc-q82L9FvJFrz1kuxwaSNVBMLCdb17tkwQXi21Hdym6DUj1F0SZxPLhuVJ41rWq3z0-9B1BO18Q4_PR-UsBmGF_DEmIin1RF-QyN8C5JbLb-uGFj28DiDY2GqttXprpfiAmKah30IoBIP0fdgwmWlfiVBsd1qSzKQoN-p639STBYKIQzkfZV5DaQuQfme8ity9G8aXSQIoAWQ',
    imageAlt: 'A sun-drenched urban community garden during the golden hour.',
    author: 'Elena Rossi — Green Spaces Collective',
    date: '2024',
    readTime: '5 MIN READ',
    content: `
      In the concrete landscape of the modern metropolis, a green movement is quietly taking root. What began as a series of guerrilla gardening efforts in neglected corners has blossomed into a sophisticated network of community hubs that provide more than just fresh produce.

      On a Tuesday afternoon at the Oak Street Garden, the air smells of wet earth and crushed mint. Here, the traditional barriers of the city—high fences and digital screens—dissolve. Retirees teach local teenagers the delicate art of pruning, while young professionals find a meditative escape from the pressures of the high-tech economy.

      The impact extends far beyond the soil. Studies conducted by local universities suggest that residents living within three blocks of a community garden report a 30% increase in social cohesion and a marked decrease in stress levels. These spaces act as "urban lungs," not just for carbon sequestration, but for the human spirit.

      ## Designing for Connection

      Unlike private yards, these gardens are designed for transparency. Low fences invite passersby to peek in, and central seating areas encourage lingering. The architecture of these spaces prioritizes the 'third place'—neither home nor work—where spontaneous community interactions can flourish without the pressure of commercial consumption.
    `,
    quote: {
      text: "The garden is a metaphor for the society we want to build: one where every member has the space to grow, and the harvest is shared by all.",
      author: "Sarah Jenkins, Founder"
    }
  },
  {
    id: 'barrier-reef',
    isHero: true,
    title: 'The Rebirth of the Great Barrier Reef: A Tale of Resilience.',
    excerpt: 'New coral restoration techniques have led to the highest coral cover in 36 years, proving that focused human ingenuity can heal our most precious ecosystems.',
    category: 'INNOVATION',
    icon: 'wb_sunny',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCtxgmXcskmyEkdE1SSsdUKl0G8mL8NuTZJ46Mzmy7RNCyfQCaHnzBlsiqi7BKMsnjdDf1h-_s8pokJ9Ma0HfBLX5cMJcyNMMs-IHUStio0oDjWi-KOS_6YnufcENewUDZLA1YiQqHpbmmq8xBcnUdCJDeqx6yh46w1nSdoWLLcahsbOqpGnszz38bhH-U644iGqBxvMeWNI_hZZwTvLNGqwAkRYet_7MJ7heF02wSbvq9xr4Fojep7BhZ6AApwwjqaFlDLhbzQ-A',
    imageAlt: 'Majestic mountain landscape',
    readTime: '8 MIN READ',
    content: `
      New coral restoration techniques have led to the highest coral cover in 36 years, proving that focused human ingenuity can heal our most precious ecosystems.

      Researchers and volunteers have been working tirelessly to transplant coral larvae and create artificial structures that encourage growth. The results have exceeded expectations, offering a glimmer of hope for marine ecosystems worldwide.
    `
  },
  {
    id: 'million-trees',
    title: 'The City That Planted a Million Trees in One Year',
    excerpt: 'How a metropolitan area transformed its concrete landscape into a thriving urban lung.',
    category: 'ENVIRONMENT',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAoIPu_L4DLZbGZi_pNuRMLEr9FRwo4c73m1uGx7baUKMSHTU61xpR_mdspzyumCHTIFHKfYPqaHpibdGBcsMA-DqmAcALSFObxgyfYMiNEK8yf4v36vY3Kj4PmdWh9PvHpsDsYvrJpsUZfK_0RTl9ar1lAVj0bvpOdMUZPigA5Gmid63_BYr-0qslHUOwMTPTmsAWlSI5hA1judhDdk_npUzLv3_mmeOBFsBfZJBhXUNzHTpUo3duD0YfieDkrbeKHiCCOLoKagQ',
    readTime: '6 MIN READ',
    content: `
      How a metropolitan area transformed its concrete landscape into a thriving urban lung.
    `
  },
  {
    id: 'library-bridge',
    title: 'The Intergenerational Library Bridge',
    excerpt: 'A new initiative pairing elderly residents with youth for storytelling and digital literacy.',
    category: 'COMMUNITY',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBPmL9jYIr6zf7xulSjrqcDS_HZrbql6yeuZTqfwVH-Y_vyW6PKZ-k2Ipy5wgIbZny_Ras9CkpbBjLQvmVHVi29x3_rV_jm3rJG55MwcO5-DyHOgtAdD-3zWSqsrLVvk-a1oKXB50TymqHhPmJf94vxjnd7geuzkw0Eex1-1GezBr1Sdm4ofi7SWMC_7es3gSI5wB7FFONVCbkcxxxwyY-tpTtziJ2hTw_Fv-Ky2ES4h_FBzsMQFY1Y3buaFpkiYVMvffGqNC_azw',
    readTime: '4 MIN READ',
    content: `
      A new initiative pairing elderly residents with youth for storytelling and digital literacy.
    `
  },
  {
    id: 'wellness-tech',
    title: 'Breakthrough in Non-Invasive Wellness Tech',
    excerpt: 'New wearable sensors are helping detect stress before it happens, leading to a mental health revolution.',
    category: 'HEALTH',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuChUR-RHpAz21jyFP7Gk5Pfqq8QGiIxX4lRy9KspteIyvGqmBl8abPkMuNVdQ0_-MjvEmsYa2ma3U1Q5-F-ZlTBqyqE2GBJNpUVPLSkuNy-0LraU8tkC2VFsCIfscNtSQflTk0JIaKw3fUt6T3a1HPvVLz7nmQJ_r5e0oBVUr0V7DNdmL_IQvLFlPwigm8ljC-e9qWpriqHvdC_ywT9LSCshY83crtfcq8kGhL6Vsqlum_EBnPs7pBxOQBNRw2jey1ycQj6BUeiZA',
    readTime: '7 MIN READ',
    content: `
      New wearable sensors are helping detect stress before it happens, leading to a mental health revolution.
    `
  }
];

async function startServer() {
  const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;

  let vite: ViteDevServer | undefined;
  if (process.env.NODE_ENV !== "production") {
    vite = await createViteServer({
      server: { middlewareMode: true, hmr: { port: 24679 } },
      appType: "spa",
    });
  }

  const server = http.createServer((req: http.IncomingMessage, res: http.ServerResponse) => {
    const url = req.url || "/";
    const method = req.method;

    // API Routes
    if (url.startsWith("/api/articles")) {
      if (method === "GET") {
        const parts = url.split("/");
        const id = parts[3];

        if (id) {
          const article = articles.find(a => a.id === id);
          if (article) {
            setTimeout(() => {
              res.writeHead(200, { "Content-Type": "application/json" });
              res.end(JSON.stringify(article));
            }, 300); // Simulate latency
            return;
          } else {
            res.writeHead(404, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ error: "Article not found" }));
            return;
          }
        }

        // Return all articles
        setTimeout(() => {
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify(articles));
        }, 200); // Simulate latency
        return;
      }

      if (method === "POST") {
        let body = "";
        req.on("data", (chunk) => {
          body += chunk.toString();
        });
        req.on("end", () => {
          try {
            const newArticle = JSON.parse(body);
            const validationErrors = validateArticle(newArticle);
            if (validationErrors.length > 0) {
              res.writeHead(400, { "Content-Type": "application/json" });
              res.end(JSON.stringify({ error: "Validation failed", details: validationErrors }));
              return;
            }
            newArticle.id = crypto.randomUUID();
            articles.push(newArticle);
            setTimeout(() => {
              res.writeHead(201, { "Content-Type": "application/json" });
              res.end(JSON.stringify(newArticle));
            }, 200);
          } catch (e) {
            res.writeHead(400, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ error: "Invalid JSON" }));
          }
        });
        return;
      }

      if (method === "PUT") {
        const parts = url.split("/");
        const id = parts[3];
        if (!id) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "ID required" }));
          return;
        }

        let body = "";
        req.on("data", (chunk) => {
          body += chunk.toString();
        });
        req.on("end", () => {
          try {
            const updatedData = JSON.parse(body);
            const validationErrors = validateArticle(updatedData);
            if (validationErrors.length > 0) {
              res.writeHead(400, { "Content-Type": "application/json" });
              res.end(JSON.stringify({ error: "Validation failed", details: validationErrors }));
              return;
            }
            const index = articles.findIndex(a => a.id === id);
            if (index !== -1) {
              articles[index] = { ...articles[index], ...updatedData, id };
              setTimeout(() => {
                res.writeHead(200, { "Content-Type": "application/json" });
                res.end(JSON.stringify(articles[index]));
              }, 200);
            } else {
              res.writeHead(404, { "Content-Type": "application/json" });
              res.end(JSON.stringify({ error: "Article not found" }));
            }
          } catch (e) {
            res.writeHead(400, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ error: "Invalid JSON" }));
          }
        });
        return;
      }

      if (method === "DELETE") {
        const parts = url.split("/");
        const id = parts[3];
        if (!id) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "ID required" }));
          return;
        }

        const index = articles.findIndex(a => a.id === id);
        if (index !== -1) {
          articles.splice(index, 1);
          setTimeout(() => {
            res.writeHead(204);
            res.end();
          }, 200);
        } else {
          res.writeHead(404, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: "Article not found" }));
        }
        return;
      }
    }

    // Serve static files / Vite dev server
    if (process.env.NODE_ENV !== "production" && vite) {
      vite.middlewares(req, res);
    } else {
      const distPath = path.join(process.cwd(), "dist");
      let filePath = path.join(distPath, url === "/" ? "index.html" : url);

      const resolvedPath = path.resolve(filePath);
      const resolvedDistPath = path.resolve(distPath);

      if (!resolvedPath.startsWith(resolvedDistPath)) {
        res.writeHead(403, { "Content-Type": "text/plain" });
        res.end("403 Forbidden");
        return;
      }

      fs.stat(filePath, (err: NodeJS.ErrnoException | null, stats: fs.Stats | undefined) => {
        if (err || !stats || !stats.isFile()) {
          filePath = path.join(distPath, "index.html");
        }

        const extname = path.extname(filePath);
        let contentType = "text/html";
        switch (extname) {
          case ".js": contentType = "text/javascript"; break;
          case ".css": contentType = "text/css"; break;
          case ".json": contentType = "application/json"; break;
          case ".png": contentType = "image/png"; break;
          case ".jpg": contentType = "image/jpeg"; break;
          case ".svg": contentType = "image/svg+xml"; break;
        }

        fs.readFile(filePath, (err: NodeJS.ErrnoException | null, content: Buffer) => {
          if (err) {
            res.writeHead(500);
            res.end("Server Error");
          } else {
            res.writeHead(200, { "Content-Type": contentType });
            res.end(content);
          }
        });
      });
    }
  });

  server.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
