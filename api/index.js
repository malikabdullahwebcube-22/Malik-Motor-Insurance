require('dotenv').config();
const app = require('../server/app');

// Local development server (not used when Vercel imports the module)
if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

module.exports = app;
