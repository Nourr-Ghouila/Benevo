import * as candidatureService from "../../services/candidatureService.js";

export const getAllCandidatures = async (req, res) => {
  try {
    const candidatures = await candidatureService.findAllCandidatures();
    res.render("candidatures/candidaturesList", { candidatures });
  } catch (error) {
    res.status(500).render("error", { message: error.message });
  }
};

export const getCandidatureById = async (req, res) => {
  try {
    const { id } = req.params;
    const candidature = await candidatureService.findCandidatureById(id);

    if (!candidature) {
      return res.status(404).render("error", { message: "Candidature non trouvée" });
    }

    res.render("candidatures/candidatureDetails", { candidature });
  } catch (error) {
    res.status(500).render("error", { message: error.message });
  }
};

export const accepterCandidature = async (req, res) => {
  try {
    await candidatureService.accepterCandidature(req.params.id);
    res.redirect("/candidatures");
  } catch (error) {
    res.status(500).render("error", { message: error.message });
  }
};

export const refuserCandidature = async (req, res) => {
  try {
    await candidatureService.refuserCandidature(req.params.id);
    res.redirect("/candidatures");
  } catch (error) {
    res.status(500).render("error", { message: error.message });
  }
};
