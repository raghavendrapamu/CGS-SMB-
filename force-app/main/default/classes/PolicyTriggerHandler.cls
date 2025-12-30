public class PolicyTriggerHandler {

    public static void run(Boolean isInsert, Boolean isUpdate, Boolean isDelete, Boolean isUndelete); {

        Set<Id> agentIds = new Set<Id>();

        if (isInsert || isUpdate || isUndelete) {
            for (Policy__c p : Trigger.new) {
                if (p.Agent_Details__c != null) {
                    agentIds.add(p.Agent_Details__c);
                }

                // If agent changed on update
                if (isUpdate && Trigger.oldMap.get(p.Id).Agent_Details__c != p.Agent_Details__c) {
                    agentIds.add(Trigger.oldMap.get(p.Id).Agent__c);
                }
            }
        }

        if (isDelete) {
            for (Policy__c p : Trigger.old) {
                if (p.Agent_Details__c != null) {
                    agentIds.add(p.Agent_Details__c);
                }
            }
        }

        // Call helper for rollup summary update
        PolicyHelper.updateAgentPolicyCount(agentIds);
    }
}
