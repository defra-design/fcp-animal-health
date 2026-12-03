//
// For guidance on how to create routes see:
// https://prototype-kit.service.gov.uk/docs/create-routes
//

const govukPrototypeKit = require('govuk-prototype-kit');
const router = govukPrototypeKit.requests.setupRouter();

// Log session data like form inputs and HTTP method
router.use((req, res, next) => { 
  const log = { 
    method: req.method, 
    url: req.originalUrl, 
    data: req.session.data 
  }; 
  console.log(JSON.stringify(log, null, 2)); 
  next(); 
});

// Track navigation between pages
router.use('/', (req, res, next) => {
  res.locals.currentURL = req.originalUrl;
  res.locals.prevURL = req.get('Referrer');
  console.log('Previous page: ' + res.locals.prevURL + ', Current page: ' + req.url);
  next();
});

// Default index route
router.get('/', (req, res) => {
  res.render('index');
});

// // Route for the ready-for-dev page
// router.get('/ready-for-dev', (req, res) => {
//   res.render('ready-for-dev.njk');
// });

// // Load routes for ready-for-dev-pages
// router.use('/ready-for-dev', require('./views/ready-for-dev/routes'));

// Back office prototypes. The file adds its own routes to the app, and must
// come before the other prototypes, whose catch-all routes would otherwise
// handle its pages. See the notes at the top of the file.
require('./views/prototypes/back-office/routes');

// Agreement and claim logic: render its pages here, as the v01 catch-all
// route would otherwise take them. The folder address opens the logic map.
router.get('/prototypes/agreement-claim-logic/:page?', (req, res, next) => {
  const page = req.params.page || 'logic-map';
  res.render('prototypes/agreement-claim-logic/' + page, (err, html) => err ? next() : res.send(html));
});

// Load routes for prototypes
router.use('/prototypes/v01', require('./views/prototypes/v01/routes'));
router.use('/prototypes/v01/new-user', require('./views/prototypes/v01/routes'));
router.use('/prototypes/v02', require('./views/prototypes/v02/routes'));
router.use('/prototypes/v02/new-user', require('./views/prototypes/v02/routes'));
router.use('/prototypes/v03', require('./views/prototypes/v03/routes'));
router.use('/prototypes/v03/new-user', require('./views/prototypes/v03/routes'));
router.use('/prototypes/v04', require('./views/prototypes/v04/routes'));
router.use('/prototypes/v04/new-user', require('./views/prototypes/v04/routes'));
router.use('/prototypes/v05', require('./views/prototypes/v05/routes'));
router.use('/prototypes/v05/new-user', require('./views/prototypes/v05/routes'));

router.use('/prototypes/v06', require('./views/prototypes/v06/routes'));
router.use('/prototypes/v06/new-user', require('./views/prototypes/v06/routes'));

router.use('/prototypes/poultry-v01', require('./views/prototypes/poultry-v01/routes'));
router.use('/prototypes/poultry-v01/new-user', require('./views/prototypes/poultry-v01/routes'));

router.use('/prototypes/guidance', require('./views/prototypes/guidance/routes'));



module.exports = router;
