public class PolicyHelper {

    public static void updateAgentPolicyCount(Set<Id> agentIds) {
        if (agentIds.isEmpty()) return;

        // Query active policy count grouped by agent
        Map<Id, Integer> policyCountMap = new Map<Id, Integer>();

        for (AggregateResult ar : [
            SELECT Agent_Details__c agentId, COUNT(Id) total
            FROM Policy__c  
            WHERE Agent_Details__c IN :agentIds
              AND Agent_Status__c = 'Active'
            GROUP BY Agent_Details__c
        ]) {
            policyCountMap.put((Id)ar.get('agentId'), (Integer)ar.get('total'));
        }

        // Prepare Agent records to update
        List<Agent_Details__c> agentsToUpdate = new List<Agent_Details__c>();

        for (Id agentId : agentIds) {
            Integer countValue = policyCountMap.containsKey(agentId) 
                                  ? policyCountMap.get(agentId)
                                  : 0;

            agentsToUpdate.add(new Agent_Details__c(
                Id = agentId,
                Total_Policies_Sold__c = countValue
            ));
        }

        update agentsToUpdate;
    }
}
