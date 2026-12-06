const express = require('express');
const rateLimit = require("express-rate-limit");
const { authenticate, authorize } = require('../middlewares/auth.middleware');
const { uploadResume, validateResume } = require('../middlewares/uploadResume');
const {createApplication, getTaskApplications, updateApplicationStatus, getMyApplications
, getApplicationResume} = require('../controllers/application.controller');

const router = express.Router();

const resumeUploadLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Upload limit reached. Please try again later.",
  },
});


router.post('/task/:id', authenticate, authorize('applicant'), resumeUploadLimiter,
              uploadResume.single('resume'), validateResume, createApplication );

router.get('/task/:id', authenticate, authorize('poster'), getTaskApplications);

router.patch('/:applicationId/status', authenticate, authorize('poster'), updateApplicationStatus);
  
router.get('/my-applications', authenticate, authorize('applicant'), getMyApplications);

router.get('/:applicationId/resume', authenticate, authorize('poster'), getApplicationResume);

module.exports = router;              