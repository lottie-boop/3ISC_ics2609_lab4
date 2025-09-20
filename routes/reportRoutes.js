const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const reportCtrl = require('../controllers/reportController');

// Users with Roles (INNER JOIN)
router.get('/reports/users-with-roles', auth(true), reportCtrl.usersWithRoles);

// Users with Profiles (LEFT JOIN)
router.get('/reports/users-with-profiles', auth(true), reportCtrl.usersWithProfiles);

// Roles with Users (RIGHT JOIN)
router.get('/reports/roles-right-join', auth(true), reportCtrl.rolesRightJoin);

// Profiles (FULL OUTER JOIN using UNION)
router.get('/reports/profiles-full-outer', auth(true), reportCtrl.profilesFullOuter);

// User-Role Combinations (CROSS JOIN)
router.get('/reports/user-role-combos', auth(true), reportCtrl.userRoleCombos);

// Referrals (SELF JOIN)
router.get('/reports/referrals', auth(true), reportCtrl.referrals);

// Latest Login per User
router.get('/reports/latest-login', auth(true), reportCtrl.latestLogin);

module.exports = router;
