import * as participationService from "../../services/participationService.js";

//list participations mobile
export const getAllParticipationsMobile = async (req, res) => {
  try {
    const participations = await participationService.findAllParticipationsMobile(
      req.utilisateur._id
    );

    return res.status(200).json(participations);

  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};
//participation by id mobile
export const getParticipationByIdMobile = async (req, res) => {
  try {
    const participation = await participationService.findParticipationByIdMobile(
      req.params.id,
      req.utilisateur._id
    );

    return res.status(200).json(participation);

  } catch (err) {
    return res.status(400).json({ error: err.message });
  }
};