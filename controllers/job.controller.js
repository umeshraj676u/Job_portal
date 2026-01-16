import Job from "../models/job.model.js";

// Admin host karega job posting


export const postJob = async (req, res) => {
  try {
    const {
      title,
      description,
      requirements,
      location,
      salary,
      jobType,
      position,
      experienceLevel,
      companyId
    } = req.body;

    // ✅ Validation
    if (
      !title || !description || !requirements || !location ||
      !salary || !jobType || !position || !experienceLevel || !companyId
    ) {
      return res.status(400).json({
        message: "All fields are required",
        success: false,
      });
    }

    // ✅ Create Job
    const job = await Job.create({
      title,
      description,
      requirements: requirements.split(","), // string → array
      location,
      salary: Number(salary),
      jobType,
      position,
      experienceLevel,
      companyId,
      createdBy: req.id, // from auth middleware
    });

    return res.status(201).json({
      message: "Job posted successfully ✅",
      success: true,
      job,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      message: "Server error",
      success: false,
    });
  }
};

// Get all jobs student ke liya


export const getAllJobs = async (req, res) => {
  try {
    const keyword = req.query.keyword || "";

    const query = {
      $or: [
        { title: { $regex: keyword, $options: "i" } },
        { description: { $regex: keyword, $options: "i" } },
      ],
    };

    const jobs = await Job.find(query)
      .populate("companyId")
      .sort({ createdAt: -1 });

    if (jobs.length === 0) {
      return res.status(404).json({
        message: "No jobs found",
        success: false,
      });
    }

    return res.status(200).json({
      jobs,
      success: true,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error",
      success: false
    });
  }
};


// Get job by id student ke liya
export const getJobById = async (req, res) => {
  try{
    const jobId = req.params.id;
    const job = await Job.findById(jobId);
    if(!job){
      return res.status(404).json({
        message:"Job not found",
        success:false
      });
    }
    return res.status(200).json({
      job,
      success:true
    });

  } catch (error){
    console.log(error);
  }
}
// Admin kitna job post kiye hain

export const getAdminJobs = async (req, res) => {
  try{
    const adminId = req.id;
   const jobs = await Job.find({ createdBy: adminId });
    if(!jobs){
      return res.status(404).json({
        message:"No jobs found",
        success:false
      });
    }
    return res.status(200).json({
      jobs,
      success:true
    });
  } catch (error){
    console.log(error);
  }
}

