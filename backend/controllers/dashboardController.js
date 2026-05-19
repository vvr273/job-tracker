import Application from '../models/Application.js';

// @desc    Get dashboard stats
// @route   GET /api/dashboard/stats
// @access  Private
export const getDashboardStats = async (req, res) => {
  try {
    const applications = await Application.find({ user: req.user._id });

    const totalApplications = applications.length;
    
    const statuses = {
      Saved: 0,
      Applied: 0,
      Assessment: 0,
      Interview: 0,
      Offer: 0,
      Rejected: 0
    };

    applications.forEach((app) => {
      if (statuses[app.status] !== undefined) {
        statuses[app.status]++;
      }
    });

    const followUpsPending = applications.filter((app) => {
      return app.followUpDate && new Date(app.followUpDate) >= new Date() && app.status !== 'Rejected' && app.status !== 'Offer';
    }).length;

    res.json({
      totalApplications,
      statuses,
      followUpsPending,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Get dashboard charts data
// @route   GET /api/dashboard/charts
// @access  Private
export const getDashboardCharts = async (req, res) => {
  try {
    const applications = await Application.find({ user: req.user._id });

    // Applications by Status
    const statusData = [
      { name: 'Saved', value: 0 },
      { name: 'Applied', value: 0 },
      { name: 'Assessment', value: 0 },
      { name: 'Interview', value: 0 },
      { name: 'Offer', value: 0 },
      { name: 'Rejected', value: 0 },
    ];

    applications.forEach((app) => {
      const statusObj = statusData.find((s) => s.name === app.status);
      if (statusObj) {
        statusObj.value++;
      }
    });

    // Applications per Month
    const monthlyDataObj = {};
    applications.forEach((app) => {
      const date = new Date(app.appliedDate);
      const monthYear = `${date.toLocaleString('default', { month: 'short' })} ${date.getFullYear()}`;
      
      if (!monthlyDataObj[monthYear]) {
        monthlyDataObj[monthYear] = 0;
      }
      monthlyDataObj[monthYear]++;
    });

    // Sort monthly data chronologically (simple approach for now, assuming within same year/recent)
    // For a more robust approach, we'd sort by actual date before formatting.
    const monthlyData = Object.keys(monthlyDataObj).map(key => ({
      name: key,
      applications: monthlyDataObj[key]
    }));

    res.json({
      statusData: statusData.filter(d => d.value > 0), // Optional: filter out 0 values
      monthlyData
    });
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};

// @desc    Get reminders
// @route   GET /api/dashboard/reminders
// @access  Private
export const getReminders = async (req, res) => {
  try {
    // Find applications with follow up dates in the next 7 days
    const today = new Date();
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);

    const reminders = await Application.find({
      user: req.user._id,
      followUpDate: { $gte: today, $lte: nextWeek },
      status: { $nin: ['Rejected', 'Offer'] }
    }).sort({ followUpDate: 1 });

    res.json(reminders);
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error: error.message });
  }
};
