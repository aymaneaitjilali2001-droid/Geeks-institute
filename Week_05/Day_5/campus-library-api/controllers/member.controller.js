import {
  createMemberModel,
  findMemberLoans,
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

    const loans = await findMemberLoans(memberId);

    res.json(loans);
  } catch (error) {
    next(error);
  }
}