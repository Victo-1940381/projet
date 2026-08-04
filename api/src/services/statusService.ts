import { messageErreur } from "@src/common/utils/erreur";
import { IStatus } from "@src/models/statusModel";
import statusRepo from "@src/repos/statusRepo";

function getToutStatus(): Promise<IStatus[]> {
    return statusRepo.getToutStatus();
}
function getStatusParId(id: number): Promise<IStatus | null> {
    return statusRepo.getStatusParId(id);
}
async function ajoutStatus(status: IStatus): Promise<void> {
    const nouveauStatus: IStatus = {
        ...status
    };
    return statusRepo.ajoutStatus(nouveauStatus);
}
async function updateStatus(id: number, status: IStatus): Promise<void> {
    const verif= await statusRepo.getStatusParId(id);
    if (!verif) {
        throw new Error(messageErreur.STATUS_INEXISTANT);
    }
    return statusRepo.updateStatus(id, status);
}
function deleteStatus(id: number): Promise<void> {
    const verif= statusRepo.getStatusParId(id);
    if (!verif) {
        throw new Error(messageErreur.STATUS_INEXISTANT);
    }
    return statusRepo.deleteStatus(id);
}
export default {
    getToutStatus,
    getStatusParId,
    ajoutStatus,
    updateStatus,
    deleteStatus
};