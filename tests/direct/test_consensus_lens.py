def test_initial_state(direct_vm, direct_deploy):
    contract = direct_deploy("contracts/consensus_lens.py")
    assert contract.get_latest_verdict() == "UNVERIFIED"
    assert contract.get_verification_count() == 0

def test_empty_latest_record(direct_vm, direct_deploy):
    contract = direct_deploy("contracts/consensus_lens.py")
    assert contract.get_latest_source() == ""
    assert contract.get_latest_claim() == ""
    assert contract.get_latest_reasoning() == ""
    assert contract.get_latest_score() == 0
