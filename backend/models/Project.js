import mongoose, { Schema }from 'mongoose';

const projectSchema = new Schema(
  {
    name: { type: String, required: [true, 'Project name is required'], trim: true, maxlength: 100 },
    description: { type: String, trim: true, maxLength: 500, default: '' },
    owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], // collaborators (stretch goal)
  },
  { timestamps: true }
);

const Projects = mongoose.model('Project', projectSchema);

export default Projects;