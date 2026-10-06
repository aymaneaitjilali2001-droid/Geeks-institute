import {
  createMemberModel,
  findMemberLoans,
  findMemberById,
} from '../models/member.model.js';

export async function createMember(req, res, next) {
  try {
    const {
      full_name,
      email,
      joining_date,
    } = req.body;

    const member = await createMemberModel(
      full_name,
      email,
      joining_date
    );

    res.status(201).json(member);
  } catch (error) {
    next(error);
  }
}

export async function getMemberLoans(req, res, next) {
  try {
    const memberId = req.params.id;

    // Vérifier que le membre existe
    const member = await findMemberById(memberId);

    if (!member) {
      return res.status(404).json({
        error: 'Member not found',
      });
    }

    // Récupérer l'historique des emprunts
    const loans = await findMemberLoans(memberId);

    res.json(loans);
  } catch (error) {
    next(error);
  }
}