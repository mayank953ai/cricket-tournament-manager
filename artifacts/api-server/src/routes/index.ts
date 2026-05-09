import { Router, type IRouter } from "express";
import healthRouter from "./health";
import overviewRouter from "./overview";
import teamsRouter from "./teams";
import playersRouter from "./players";
import matchesRouter from "./matches";
import notificationsRouter from "./notifications";
import chatRouter from "./chat";
import kanbanRouter from "./kanban";

const router: IRouter = Router();

router.use(healthRouter);
router.use(overviewRouter);
router.use(teamsRouter);
router.use(playersRouter);
router.use(matchesRouter);
router.use(notificationsRouter);
router.use(chatRouter);
router.use(kanbanRouter);

export default router;
