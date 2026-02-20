import Map "mo:core/Map";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Iter "mo:core/Iter";

actor {
  type AdSenseAccount = {
    accountId : Text;
    publisherId : Text;
    accountName : Text;
    email : Text;
    status : Text;
    creationDate : Int;
  };

  let accounts = Map.empty<Text, AdSenseAccount>();

  public shared ({ caller }) func addAccount(account : AdSenseAccount) : async () {
    if (accounts.containsKey(account.accountId)) {
      Runtime.trap("Account already exists with this ID");
    };
    accounts.add(account.accountId, account);
  };

  public query ({ caller }) func getAccount(accountId : Text) : async AdSenseAccount {
    switch (accounts.get(accountId)) {
      case (null) { Runtime.trap("Account not found") };
      case (?account) { account };
    };
  };

  public query ({ caller }) func getAllAccounts() : async [AdSenseAccount] {
    accounts.values().toArray();
  };

  public shared ({ caller }) func updateAccount(account : AdSenseAccount) : async () {
    switch (accounts.get(account.accountId)) {
      case (null) { Runtime.trap("Account not found") };
      case (?_) {
        accounts.add(account.accountId, account);
      };
    };
  };

  public shared ({ caller }) func deleteAccount(accountId : Text) : async () {
    if (not accounts.containsKey(accountId)) {
      Runtime.trap("Account not found");
    };
    accounts.remove(accountId);
  };
};
